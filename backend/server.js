import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import projectRoutes    from './routes/projects.js';
import toolRoutes       from './routes/tools.js';
import experienceRoutes from './routes/experiences.js';
import resumeRoutes     from './routes/resume.js';

dotenv.config();

const app  = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/projects',    projectRoutes);
app.use('/api/tools',       toolRoutes);
app.use('/api/experiences', experienceRoutes);
app.use('/api/resume',      resumeRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Portfolio API is running', timestamp: new Date() });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Portfolio API running on http://localhost:${PORT}`);
});
