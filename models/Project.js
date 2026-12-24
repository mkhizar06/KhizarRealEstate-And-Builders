import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    sector: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['Completed', 'In Progress', 'Upcoming'],
      default: 'Completed',
    },
    description: { type: String, required: true, trim: true },
    photo: { type: String, required: true, trim: true },
    specification: { type: String, required: true, trim: true },
    text: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

const Project = mongoose.model('Project', projectSchema);
export default Project;
