import express from 'express';
import Project from '../models/Project.js';
import Inquiry from '../models/Inquiry.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.render('pages/index', { title: 'Home', currentPath: '/' });
});

router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 }).lean();
    res.render('pages/projects', {
      title: 'Projects',
      currentPath: '/projects',
      projects,
    });
  } catch (err) {
    console.error('Error loading projects page:', err);
    res.render('pages/projects', {
      title: 'Projects',
      currentPath: '/projects',
      projects: [],
    });
  }
});

router.get('/services', (req, res) => {
  res.render('pages/services', { title: 'Services', currentPath: '/services' });
});

router.get('/process', (req, res) => {
  res.render('pages/process', { title: 'Process', currentPath: '/process' });
});

router.get('/about', (req, res) => {
  res.render('pages/about', { title: 'About', currentPath: '/about' });
});

router.get('/inquiry', (req, res) => {
  res.render('pages/inquiry', {
    title: 'Property Inquiry',
    currentPath: '/inquiry',
    submitted: false,
    error: null,
  });
});

router.get('/contact', (req, res) => {
  res.render('pages/contact', {
    title: 'Contact',
    currentPath: '/contact',
    submitted: false,
    error: null,
  });
});

router.post('/contact', async (req, res) => {
  try {
    const { name, phone, email, service, message } = req.body;
    await Inquiry.create({
      name: name?.trim(),
      phone: phone?.trim(),
      email: email?.trim() || '',
      message: `[${service || 'General'}] ${message?.trim() || ''}`,
    });
    res.render('pages/contact', {
      title: 'Contact',
      currentPath: '/contact',
      submitted: true,
      error: null,
    });
  } catch (err) {
    console.error('Contact form error:', err);
    res.status(400).render('pages/contact', {
      title: 'Contact',
      currentPath: '/contact',
      submitted: false,
      error: 'Please fill in all required fields.',
    });
  }
});

export default router;
