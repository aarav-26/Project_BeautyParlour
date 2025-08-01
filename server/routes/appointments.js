import express from 'express';
import Appointment from '../models/Appointment.js';
import Service from '../models/Service.js';
import User from '../models/User.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Get appointments
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { status, date, page = 1, limit = 10 } = req.query;
    
    const filters = {};
    if (status) filters.status = status;
    if (date) filters.date = date;

    const appointments = await Appointment.findByUser(
      req.user.userId, 
      req.user.role, 
      filters
    );

    // Simple pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedAppointments = appointments.slice(startIndex, endIndex);

    res.json({
      appointments: paginatedAppointments,
      totalPages: Math.ceil(appointments.length / limit),
      currentPage: parseInt(page),
      total: appointments.length
    });
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new appointment
router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      artistId,
      serviceIds,
      appointmentDate,
      startTime,
      notes
    } = req.body;

    // Validation
    if (!artistId || !serviceIds || !Array.isArray(serviceIds) || serviceIds.length === 0) {
      return res.status(400).json({ message: 'Artist and services are required' });
    }

    if (!appointmentDate || !startTime) {
      return res.status(400).json({ message: 'Date and time are required' });
    }

    // Validate artist
    const artist = await User.findById(artistId);
    if (!artist || artist.role !== 'artist' || !artist.is_active) {
      return res.status(400).json({ message: 'Invalid artist selected' });
    }

    // Validate services and calculate total
    let totalAmount = 0;
    let totalDuration = 0;

    for (const serviceId of serviceIds) {
      const service = await Service.findById(serviceId);
      if (!service || !service.is_active) {
        return res.status(400).json({ message: 'Invalid service selected' });
      }
      totalAmount += parseFloat(service.price);
      totalDuration += parseInt(service.duration_minutes);
    }

    // Calculate end time
    const startDateTime = new Date(`${appointmentDate}T${startTime}`);
    const endDateTime = new Date(startDateTime.getTime() + totalDuration * 60000);
    const endTime = endDateTime.toTimeString().slice(0, 5);

    // Check for conflicts
    const hasConflict = await Appointment.checkConflicts(
      artistId, 
      appointmentDate, 
      startTime, 
      endTime
    );

    if (hasConflict) {
      return res.status(400).json({ message: 'Time slot not available' });
    }

    // Create appointment
    const appointmentId = await Appointment.create({
      customerId: req.user.userId,
      artistId,
      serviceIds,
      appointmentDate,
      startTime,
      endTime,
      durationMinutes: totalDuration,
      totalAmount,
      customerNotes: notes
    });

    const appointment = await Appointment.findById(appointmentId);

    // Send real-time notification
    const io = req.app.get('io');
    if (io) {
      io.to(artistId.toString()).emit('new-appointment', appointment);
    }

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment
    });
  } catch (error) {
    console.error('Create appointment error:', error);
    res.status(500).json({ message: 'Server error during booking' });
  }
});

// Update appointment status
router.put('/:id/status', authenticateToken, async (req, res) => {
  try {
    const { status, notes } = req.body;
    const appointmentId = req.params.id;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check permissions
    if (req.user.role === 'customer' && appointment.customer_id !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }
    if (req.user.role === 'artist' && appointment.artist_id !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const updatedAppointment = await Appointment.updateStatus(
      appointmentId, 
      status, 
      notes, 
      req.user.role
    );

    // Send real-time notifications
    const io = req.app.get('io');
    if (io) {
      const notificationData = { appointment: updatedAppointment, status, updatedBy: req.user.role };
      
      if (req.user.role !== 'customer') {
        io.to(appointment.customer_id.toString()).emit('appointment-updated', notificationData);
      }
      if (req.user.role !== 'artist') {
        io.to(appointment.artist_id.toString()).emit('appointment-updated', notificationData);
      }
    }

    res.json({
      message: 'Appointment status updated successfully',
      appointment: updatedAppointment
    });
  } catch (error) {
    console.error('Update appointment status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add review
router.post('/:id/review', authenticateToken, requireRole(['customer']), async (req, res) => {
  try {
    const { rating, review } = req.body;
    const appointmentId = req.params.id;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (appointment.customer_id !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    if (appointment.status !== 'completed') {
      return res.status(400).json({ message: 'Can only review completed appointments' });
    }

    const updatedAppointment = await Appointment.addReview(
      appointmentId, 
      req.user.userId, 
      rating, 
      review
    );

    res.json({
      message: 'Review added successfully',
      appointment: updatedAppointment
    });
  } catch (error) {
    console.error('Add review error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get today's appointments (for dashboard)
router.get('/today', authenticateToken, async (req, res) => {
  try {
    const artistId = req.user.role === 'artist' ? req.user.userId : null;
    const appointments = await Appointment.getTodaysAppointments(artistId);

    res.json({ appointments });
  } catch (error) {
    console.error('Get today\'s appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get artist availability
router.get('/availability/:artistId', async (req, res) => {
  try {
    const { artistId } = req.params;
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ message: 'Date is required' });
    }

    const artist = await User.findById(artistId);
    if (!artist || artist.role !== 'artist') {
      return res.status(404).json({ message: 'Artist not found' });
    }

    const availability = await User.getArtistAvailability(artistId, date);
    
    if (!availability.length || !availability[0].is_available) {
      return res.json({ availableSlots: [] });
    }

    // Get existing appointments for the date
    const existingAppointments = await Appointment.findByUser(artistId, 'artist', { date });

    // Generate available time slots (simplified)
    const availableSlots = generateTimeSlots(
      availability[0].start_time,
      availability[0].end_time,
      existingAppointments
    );

    res.json({ availableSlots });
  } catch (error) {
    console.error('Get availability error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Helper function to generate time slots
function generateTimeSlots(startTime, endTime, existingAppointments) {
  const slots = [];
  const slotDuration = 30; // 30 minutes slots
  
  const start = new Date(`2000-01-01T${startTime}`);
  const end = new Date(`2000-01-01T${endTime}`);

  while (start < end) {
    const slotStart = start.toTimeString().slice(0, 5);
    const slotEnd = new Date(start.getTime() + slotDuration * 60000).toTimeString().slice(0, 5);

    // Check if slot conflicts with existing appointments
    const hasConflict = existingAppointments.some(appointment => {
      return (slotStart < appointment.end_time && slotEnd > appointment.start_time);
    });

    if (!hasConflict) {
      slots.push({
        startTime: slotStart,
        endTime: slotEnd
      });
    }

    start.setMinutes(start.getMinutes() + slotDuration);
  }

  return slots;
}

export default router;