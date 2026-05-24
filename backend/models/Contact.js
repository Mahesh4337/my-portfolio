/**
 * CONTACT MODEL
 * Defines the shape of contact form data stored in MongoDB.
 * Think of this as a "template" for each message document.
 */

const mongoose = require('mongoose');

// Define the schema (structure/rules for data)
const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],    // Must be provided
      trim: true,                               // Remove extra whitespace
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,                          // Store emails in lowercase
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/,
        'Please enter a valid email address',
      ],
    },
    subject: {
      type: String,
      trim: true,
      maxlength: [100, 'Subject cannot exceed 100 characters'],
      default: 'No Subject',
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      minlength: [10, 'Message must be at least 10 characters'],
      maxlength: [2000, 'Message cannot exceed 2000 characters'],
    },
    // Status field — useful for admin to track which messages were read/replied
    status: {
      type: String,
      enum: ['unread', 'read', 'replied'],      // Only these values allowed
      default: 'unread',
    },
    // IP address of the sender (for spam prevention)
    ipAddress: {
      type: String,
      default: '',
    },
  },
  {
    // timestamps: true automatically adds createdAt and updatedAt fields
    timestamps: true,
  }
);

// Create and export the model
// 'Contact' becomes the 'contacts' collection in MongoDB
module.exports = mongoose.model('Contact', contactSchema);
