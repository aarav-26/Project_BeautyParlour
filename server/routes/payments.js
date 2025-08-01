import express from 'express';
import Stripe from 'stripe';
import Appointment from '../models/Appointment.js';
import User from '../models/User.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_...');

// Create payment intent for appointment deposit
router.post('/create-payment-intent', authenticateToken, async (req, res) => {
  try {
    const { appointmentId, amount, paymentType = 'deposit' } = req.body;

    const appointment = await Appointment.findById(appointmentId)
      .populate('customer')
      .populate('services.service');

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (appointment.customer._id.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        appointmentId: appointmentId,
        customerId: req.user.userId,
        paymentType: paymentType
      },
      description: `${paymentType === 'deposit' ? 'Deposit' : 'Payment'} for appointment on ${appointment.date.toDateString()}`
    });

    // Update appointment with payment intent ID
    appointment.stripePaymentIntentId = paymentIntent.id;
    await appointment.save();

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });
  } catch (error) {
    console.error('Create payment intent error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Confirm payment
router.post('/confirm-payment', authenticateToken, async (req, res) => {
  try {
    const { paymentIntentId, appointmentId } = req.body;

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    
    if (paymentIntent.status === 'succeeded') {
      const appointment = await Appointment.findById(appointmentId);
      
      if (paymentIntent.metadata.paymentType === 'deposit') {
        appointment.paymentStatus = 'deposit-paid';
        appointment.depositAmount = paymentIntent.amount / 100;
      } else {
        appointment.paymentStatus = 'fully-paid';
        appointment.finalAmount = paymentIntent.amount / 100;
      }

      appointment.paymentMethod = 'online';
      await appointment.save();

      // Add loyalty points to customer
      const customer = await User.findById(appointment.customer);
      await customer.addLoyaltyPoints(paymentIntent.amount / 100);

      res.json({
        message: 'Payment confirmed successfully',
        appointment
      });
    } else {
      res.status(400).json({ message: 'Payment not successful' });
    }
  } catch (error) {
    console.error('Confirm payment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Process refund
router.post('/refund', authenticateToken, async (req, res) => {
  try {
    const { appointmentId, amount, reason } = req.body;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (!appointment.stripePaymentIntentId) {
      return res.status(400).json({ message: 'No payment found for this appointment' });
    }

    const refund = await stripe.refunds.create({
      payment_intent: appointment.stripePaymentIntentId,
      amount: Math.round(amount * 100),
      reason: 'requested_by_customer',
      metadata: {
        appointmentId: appointmentId,
        refundReason: reason
      }
    });

    if (refund.status === 'succeeded') {
      appointment.paymentStatus = 'refunded';
      appointment.status = 'cancelled';
      appointment.cancellationReason = reason;
      appointment.cancellationDate = new Date();
      await appointment.save();

      res.json({
        message: 'Refund processed successfully',
        refund
      });
    } else {
      res.status(400).json({ message: 'Refund failed' });
    }
  } catch (error) {
    console.error('Process refund error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get payment history
router.get('/history', authenticateToken, async (req, res) => {
  try {
    let query = {};
    
    if (req.user.role === 'customer') {
      query.customer = req.user.userId;
    }

    const appointments = await Appointment.find({
      ...query,
      paymentStatus: { $in: ['deposit-paid', 'fully-paid', 'refunded'] }
    })
    .populate('services.service', 'name price')
    .populate('artist', 'name')
    .sort({ createdAt: -1 });

    const paymentHistory = appointments.map(appointment => ({
      id: appointment._id,
      date: appointment.date,
      services: appointment.services.map(s => s.service.name).join(', '),
      artist: appointment.artist.name,
      amount: appointment.finalAmount || appointment.depositAmount,
      paymentStatus: appointment.paymentStatus,
      paymentMethod: appointment.paymentMethod,
      createdAt: appointment.createdAt
    }));

    res.json({ paymentHistory });
  } catch (error) {
    console.error('Get payment history error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;