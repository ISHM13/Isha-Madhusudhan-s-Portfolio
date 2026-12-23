/**
 * ResumePage.jsx  —  route: /resume
 *
 * HOW TO UPDATE YOUR RESUME:
 *   1. Export your Overleaf resume as a PDF.
 *   2. Place it at: frontend/public/resume/resume.pdf
 *   3. The page will automatically show the new version on next deploy.
 */
const RESUME_PATH = '/resume/resume.pdf';

export default function ResumePage() {
  return (
    <div className="section-container max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="section-heading mb-0">Resume</h1>
        <a href={RESUME_PATH} download className="text-sm text-brand-accent hover:underline">
          Download PDF ↓
        </a>
      </div>
      <div className="w-full rounded-xl overflow-hidden border border-white/10 bg-brand-surface">
        <iframe src={`${RESUME_PATH}#view=FitH`} title="Isha Madhusudhan Resume"
          className="w-full" style={{ height: '80vh', minHeight: '600px' }} />
      </div>
      <p className="mt-4 text-xs text-brand-muted text-center">
        Having trouble viewing?{' '}
        <a href={RESUME_PATH} className="text-brand-accent hover:underline" target="_blank" rel="noreferrer">
          Open in a new tab
        </a>
      </p>
    </div>
  );
}
