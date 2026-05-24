/**
 * PROJECTS ROUTES
 * GET  /api/projects       — Get all projects
 * GET  /api/projects/:id   — Get single project
 * POST /api/projects       — Add a new project (admin)
 */

const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// GET all projects
router.get('/', async (req, res) => {
  try {
    const { category } = req.query; // Optional filter: ?category=frontend
    const filter = category && category !== 'all' ? { category } : {};

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });

    res.json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET single project
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST create project (you would add auth middleware here later)
router.post('/', async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json({ success: true, data: project });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
