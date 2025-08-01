import express from 'express';
import Service from '../models/Service.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Get all services
router.get('/', async (req, res) => {
  try {
    const { category, active } = req.query;
    
    const filters = {};
    if (category) filters.category = category;
    if (active !== undefined) filters.isActive = active === 'true';

    const services = await Service.findAll(filters);
    res.json({ services });
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get service by ID
router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.json({ service });
  } catch (error) {
    console.error('Get service error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get popular services
router.get('/popular/list', async (req, res) => {
  try {
    const { limit = 6 } = req.query;
    const services = await Service.getPopularServices(parseInt(limit));
    res.json({ services });
  } catch (error) {
    console.error('Get popular services error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create service (admin only)
router.post('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const serviceData = req.body;
    const serviceId = await Service.create(serviceData);
    const service = await Service.findById(serviceId);
    
    res.status(201).json({
      message: 'Service created successfully',
      service
    });
  } catch (error) {
    console.error('Create service error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update service (admin only)
router.put('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const serviceId = req.params.id;
    const updateData = req.body;
    
    const service = await Service.update(serviceId, updateData);
    
    res.json({
      message: 'Service updated successfully',
      service
    });
  } catch (error) {
    console.error('Update service error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get services by artist
router.get('/artist/:artistId', async (req, res) => {
  try {
    const services = await Service.findByArtist(req.params.artistId);
    res.json({ services });
  } catch (error) {
    console.error('Get artist services error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;