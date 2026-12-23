/**
 * projects.js — Add, remove, or edit projects here.
 *
 * Fields:
 *   slug        — URL-safe id used in route /projects/<slug>
 *   title       — display name
 *   year        — e.g. "Fall 2025"
 *   description — 1-2 sentence summary shown on the grid card
 *   tags        — filter tags (keep them consistent)
 *   coverImage  — path relative to frontend/public/
 *   caseStudy   — true once you've written the case study page
 *   link        — external link (GitHub, Figma, live site) — optional
 */
export const projects = [
  {
    slug: 'karp',
    title: 'Karp — Gamified Volunteering',
    year: 'Fall 2025',
    description: '13-screen high-fidelity Figma flow and UI kit for a gamified volunteering app, built during Generate Product Development Studio.',
    tags: ['Product Design', 'Figma', 'Generate'],
    coverImage: '/images/karp/cover.png',
    caseStudy: false,
    link: '',
  },
  {
    slug: 'clueless-closet',
    title: 'Clueless Closet Manager',
    year: 'Fall 2025',
    description: 'Full-stack wardrobe digitization app — snap photos, tag items, and build outfits. Built as a team databases project.',
    tags: ['Full Stack', 'React', 'MySQL', 'Node.js'],
    coverImage: '/images/clueless-closet/cover.png',
    caseStudy: false,
    link: '',
  },
  {
    slug: 'fenway-health',
    title: 'Fenway Health Community Resource Hub',
    year: 'Fall 2026',
    description: 'Staff submission workflow, dashboard, and table view for a community resource hub. Designed in Figma for Code4Community.',
    tags: ['Product Design', 'Figma', 'Code4Community'],
    coverImage: '/images/fenway-health/cover.png',
    caseStudy: false,
    link: '',
  },
  {
    slug: 'equitable',
    title: 'Equitable — Freelance Talent Platform',
    year: 'Spring 2026',
    description: 'Freelance talent-matching and milestone-escrow concept with a "Magic Number" calculator. Built for Finnovate.',
    tags: ['Product Design', 'Figma', 'MVP'],
    coverImage: '/images/equitable/cover.png',
    caseStudy: false,
    link: '',
  },
  {
    slug: 'focus-bloom',
    title: 'Focus Bloom',
    year: 'Spring 2026',
    description: 'Digital wellness concept with seedling character "Pip" — built for WISE WeLaunch.',
    tags: ['Product Design', 'Figma', 'Wellness'],
    coverImage: '/images/focus-bloom/cover.png',
    caseStudy: false,
    link: '',
  },
];
