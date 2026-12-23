/**
 * routes/resume.js
 * Returns resume metadata. The PDF itself lives in frontend/public/resume/resume.pdf.
 */
import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    path: '/resume/resume.pdf',
    label: 'Isha Madhusudhan Resume',
    updatedAt: null,   // TODO: store in DB and return real date
  });
});

export default router;
