import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Project from '../models/Project.js';

const initialProjects = [
  {
    title: '10 Marla Luxury House',
    sector: 'Road 3/1, Sector M',
    status: 'Completed',
    description: '10 Marla triple-storey house with modern elevation',
    photo: '/assets/images/p5.jpeg',
    specification: 'Marble flooring, wooden doors, imported fittings.',
    text: 'Delivered on time and the quality is excellent.',
  },
  {
    title: '5 Marla House',
    sector: 'Sector A Urban Boulevard',
    status: 'Completed',
    description: '5 Marla triple-storey house with modern elevation',
    photo: '/assets/images/p3.jpeg',
    specification: 'Granite flooring, wooden doors, imported fittings.',
    text: 'Regular updates made the process stress free.',
  },
  {
    title: '5 Marla Corner House',
    sector: 'Sector H',
    status: 'Completed',
    description: '5 Marla triple-storey house with modern elevation',
    photo: '/assets/images/p4.jpeg',
    specification: 'Corner-facing design, spacious lounge, modern finishes and car parking.',
    text: 'Great attention to detail and quality of work.',
  },
  {
    title: '8 Marla Modern House',
    sector: 'Sector N',
    status: 'Completed',
    description: '8 Marla triple-storey house with modern elevation',
    photo: '/assets/images/p1.jpeg',
    specification: '8 Marla triple-storey house with modern elevation, spacious rooms and modern finishes.',
    text: 'Very professional team, highly recommended.',
  },
];

async function seed() {
  try {
    await connectDB();
    const force = process.argv.includes('--force');

    if (force) {
      await Project.deleteMany({});
      console.log('Cleared existing projects.');
    }

    const existingCount = await Project.countDocuments();
    if (existingCount > 0) {
      console.log(`Database already has ${existingCount} projects. Skipping seed (use --force to reset).`);
    } else {
      const inserted = await Project.insertMany(initialProjects);
      console.log(`Seeded ${inserted.length} projects into MongoDB.`);
    }
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seed();
