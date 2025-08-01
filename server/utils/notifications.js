import nodemailer from 'nodemailer';
import twilio from 'twilio';
import Appointment from '../models/Appointment.js';

// Email configuration
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// SMS configuration
const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export const sendEmail = async (to, subject, html) => {
  try {
    if (!process.env.SMTP_USER) {
      console.log('Email would be sent:', { to, subject });
      return;
    }

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject,
      html
    });
    
    console.log('Email sent successfully to:', to);
  } catch (error) {
    console.error('Email sending error:', error);
  }
};

export const sendSMS = async (to, message) => {
  try {
    if (!process.env.TWILIO_ACCOUNT_SID) {
      console.log('SMS would be sent:', { to, message });
      return;
    }

    await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to
    });
    
    console.log('SMS sent successfully to:', to);
  } catch (error) {
    console.error('SMS sending error:', error);
  }
};

export const sendNotification = async (email, subject, message, phone = null) => {
  await sendEmail(email, subject, `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #e11d48;">${subject}</h2>
      <p>${message}</p>
      <hr>
      <p style="color: #666; font-size: 12px;">
        This is an automated message from Belle Beauté Beauty Parlour.
      </p>
    </div>
  `);

  if (phone) {
    await sendSMS(phone, message);
  }
};

export const sendAppointmentReminders = async () => {
  try {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const dayAfterTomorrow = new Date(tomorrow);
    dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);

    // Find appointments for tomorrow that haven't received reminders
    const appointments = await Appointment.find({
      date: { $gte: tomorrow, $lt: dayAfterTomorrow },
      status: { $in: ['pending', 'confirmed'] },
      remindersSent: { $lt: 2 }
    })
    .populate('customer', 'name email phone')
    .populate('artist', 'name')
    .populate('services.service', 'name');

    for (const appointment of appointments) {
      const serviceNames = appointment.services.map(s => s.service.name).join(', ');
      const message = `Reminder: You have an appointment tomorrow at ${appointment.startTime} with ${appointment.artist.name} for ${serviceNames}. Please arrive 10 minutes early.`;

      await sendNotification(
        appointment.customer.email,
        'Appointment Reminder - Belle Beauté',
        message,
        appointment.customer.phone
      );

      // Update reminder count
      appointment.remindersSent += 1;
      appointment.lastReminderSent = new Date();
      await appointment.save();
    }

    console.log(`Sent reminders for ${appointments.length} appointments`);
  } catch (error) {
    console.error('Send reminders error:', error);
  }
};