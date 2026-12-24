import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import { connectDB } from './config/db.js';
import pagesRoutes from './routes/pages.routes.js';
import apiRoutes from './routes/api.routes.js';
import chatRoutes from './routes/chat.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Routes
app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Khizar Real Estate server is running' });
});
app.use('/api', apiRoutes);
app.use('/api', chatRoutes);
app.use('/', pagesRoutes);

// Start server after connecting to MongoDB
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });

export default app;
