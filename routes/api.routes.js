import express from 'express';
import Project from '../models/Project.js';
import Inquiry from '../models/Inquiry.js';

const router = express.Router();

// GET /api/projects - fetch projects from MongoDB with optional filters
router.get('/projects', async (req, res) => {
  try {
    const { search = '', sector = 'all', status = 'all' } = req.query;
    const query = {};

    if (sector && sector !== 'all') {
      query.sector = { $regex: sector, $options: 'i' };
    }
    if (status && status !== 'all') {
      query.status = { $regex: `^${status}$`, $options: 'i' };
    }
    if (search.trim()) {
      query.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { sector: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    const projects = await Project.find(query).sort({ createdAt: -1 }).lean();
    res.json({ ok: true, projects });
  } catch (err) {
    console.error('GET /api/projects error:', err);
    res.status(500).json({ ok: false, error: 'Failed to load projects.' });
  }
});

// POST /api/inquiries - save a new inquiry to MongoDB
router.post('/inquiries', async (req, res) => {
  try {
    const { name, fullName, phone, email, plotSize, sector, service, message } = req.body;
    const finalName = (name || fullName || '').trim();
    const finalMessage = (message || (service ? `Service: ${service}` : '')).trim();

    if (!finalName || !phone || !finalMessage) {
      return res.status(400).json({
        ok: false,
        error: 'Name, phone number, and message are required.',
      });
    }

    const inquiry = await Inquiry.create({
      name: finalName,
      phone: phone.trim(),
      email: (email || '').trim(),
      plotSize: (plotSize || '').trim(),
      sector: (sector || '').trim(),
      message: finalMessage,
    });

    res.status(201).json({ ok: true, inquiry });
  } catch (err) {
    console.error('POST /api/inquiries error:', err);
    res.status(500).json({ ok: false, error: 'Failed to submit inquiry.' });
  }
});

export default router;
