/**
 * CONTACT ROUTES
 * POST /api/contact — Save a new contact form message
 * GET  /api/contact — (Admin) Get all messages
 */

const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// ============================================================
// POST /api/contact — Save a contact form submission
// ============================================================
router.post('/', async (req, res) => {
  try {
    // Extract data from request body
    const { name, email, subject, message } = req.body;

    // Basic validation (schema also validates, but this gives faster feedback)
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and message.',
      });
    }

    // Create a new Contact document
    const newContact = new Contact({
      name,
      email,
      subject: subject || 'No Subject',
      message,
      // Get sender's IP address (useful for blocking spam)
      ipAddress: req.ip || req.connection.remoteAddress,
    });

    // Save to MongoDB
    await newContact.save();

    // OPTIONAL: Send email notification to yourself here
    // You can add nodemailer here later to receive email alerts
    // when someone fills your contact form

    // Send success response to frontend
    res.status(201).json({
      success: true,
      message: 'Message received! I\'ll get back to you within 24 hours. 🚀',
      data: {
        id: newContact._id,
        name: newContact.name,
        email: newContact.email,
        createdAt: newContact.createdAt,
      },
    });

    console.log(`📬 New contact from: ${name} <${email}>`);

  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join('. '),
      });
    }

    // General error
    console.error('Contact form error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again or email me directly.',
    });
  }
});

// ============================================================
// GET /api/contact — Retrieve all messages (admin use)
// In production, protect this with authentication!
// ============================================================
router.get('/', async (req, res) => {
  try {
    // Get all messages, sorted by newest first
    const contacts = await Contact.find({})
      .sort({ createdAt: -1 })  // -1 = descending (newest first)
      .select('-ipAddress');     // Don't expose IP addresses in response

    res.json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    console.error('Fetch contacts error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
