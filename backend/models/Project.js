/**
 * PROJECT MODEL
 * Stores portfolio project data in MongoDB.
 * This lets you add/edit projects from an admin panel later.
 */

const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    tags: {
      type: [String],     // Array of strings: ['React', 'Node.js', 'MongoDB']
      default: [],
    },
    category: {
      type: String,
      enum: ['fullstack', 'frontend', 'backend', 'other'],
      default: 'other',
    },
    githubUrl: {
      type: String,
      trim: true,
      default: '',
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
    },
    imageColor: {
      type: String,           // CSS gradient string for project card background
      default: 'linear-gradient(135deg, #0f0c29, #302b63)',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,           // Controls display order
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Project', projectSchema);
