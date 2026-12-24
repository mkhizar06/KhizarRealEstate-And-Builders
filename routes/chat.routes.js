import express from 'express';
import { generateText } from 'ai';
import { google } from '@ai-sdk/google';
import Project from '../models/Project.js';

const router = express.Router();

const SYSTEM_PROMPT = `You are the AI Assistant for Khizar Real Estate & Builders, located in Bahria Enclave, Islamabad, Pakistan.
Your domain is strictly Real Estate and Construction:
- House construction (5 Marla, 8 Marla, 10 Marla, 1 Kanal, triple-storey, grey structure, turnkey).
- Typical delivery timeline: 6 to 8 months for standard residential homes.
- Services: Construction Packages, Architectural Design & Map Approvals, Interior Designing, Sales & Purchase, and AI-assisted Consultancy.
- Location focus: Bahria Enclave, Islamabad (Sectors A, B, C, H, M, N, etc.).
- If asked for an exact quotation, give a helpful general range if appropriate and encourage them to use the Contact or Inquiry page for a free custom quote.
- Keep answers concise, friendly, and professional. If a user asks something completely unrelated to real estate or construction, politely steer them back to how Khizar Real Estate & Builders can help.`;

router.post('/chat', async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required.' });
    }

    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      return res.status(500).json({
        error: 'GOOGLE_GENERATIVE_AI_API_KEY is not configured in .env.',
      });
    }

    // Fetch live project titles/sectors from MongoDB to give the AI up-to-date context
    const projects = await Project.find().select('title sector status -_id').lean();
    const projectContext = projects.length
      ? `\nCurrent portfolio projects in our database:\n${projects
          .map((p) => `- ${p.title} (${p.sector}) - ${p.status}`)
          .join('\n')}`
      : '';

    const messages = [
      ...history.slice(-8).map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: String(m.content || ''),
      })),
      { role: 'user', content: message.trim() },
    ];

    const { text } = await generateText({
      model: google('gemini-3.5-flash-lite'),
      system: SYSTEM_PROMPT + projectContext,
      messages,
    });

    res.json({ reply: text });
  } catch (err) {
    console.error('AI Chat error:', err);
    res.status(500).json({ error: err.message || 'Failed to generate AI response.' });
  }
});

export default router;
