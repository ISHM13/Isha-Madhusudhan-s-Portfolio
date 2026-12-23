/**
 * _TEMPLATE.jsx — Copy, rename, and fill in the blanks.
 *
 * Steps:
 *   1. cp _TEMPLATE.jsx KarpStudy.jsx   (or whatever the project is)
 *   2. Fill in title, tags, year, role
 *   3. Add a route in src/App.jsx
 *   4. Set caseStudy: true in src/data/projects.js
 *   5. Put images in frontend/public/images/<slug>/
 */
import CaseStudyLayout  from '../../components/case-study/CaseStudyLayout.jsx';
import CaseStudyHero    from '../../components/case-study/CaseStudyHero.jsx';
import CaseStudySection from '../../components/case-study/CaseStudySection.jsx';
import CaseStudyGallery from '../../components/case-study/CaseStudyGallery.jsx';

export default function ProjectNameStudy() {
  return (
    <CaseStudyLayout
      title="Project Name"
      tags={['Tag 1', 'Tag 2']}
      year="Season Year"
      role="Your Role"
    >
      <CaseStudyHero src="/images/template/hero.png" alt="Project hero" />

      <CaseStudySection
        heading="Overview"
        body="A short summary of the project: what it is, who it's for, and why it matters."
      />

      <CaseStudySection
        heading="Problem"
        body="What problem were you solving? What was the context or constraint?"
      />

      <CaseStudySection
        heading="Process"
        body="How did you approach it? What research, decisions, or pivots happened?"
        imageSrc="/images/template/process.png"
        imageAlt="Process diagram"
        imagePos="right"
      />

      <CaseStudySection
        heading="Outcome"
        body="What did you ship? What impact did it have? What did you learn?"
      />

      <CaseStudyGallery
        cols={3}
        images={[
          { src: '/images/template/screen-1.png', alt: 'Screen 1' },
          { src: '/images/template/screen-2.png', alt: 'Screen 2' },
          { src: '/images/template/screen-3.png', alt: 'Screen 3' },
        ]}
      />
    </CaseStudyLayout>
  );
}
