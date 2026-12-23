# components/case-study/

Base template components for every case study page.
Every project deep-dive uses these — you never lay out a case study from scratch.

## Components

| File                   | Purpose                                                      |
|------------------------|--------------------------------------------------------------|
| `CaseStudyLayout.jsx`  | Outer wrapper — back link, page title, meta row             |
| `CaseStudyHero.jsx`    | Full-width hero image / banner area                         |
| `CaseStudySection.jsx` | Reusable content block: heading + body + optional image     |
| `CaseStudyGallery.jsx` | 2- or 3-column image grid for screens / mockups             |

## Usage

```jsx
import CaseStudyLayout  from '../../components/case-study/CaseStudyLayout.jsx';
import CaseStudyHero    from '../../components/case-study/CaseStudyHero.jsx';
import CaseStudySection from '../../components/case-study/CaseStudySection.jsx';
import CaseStudyGallery from '../../components/case-study/CaseStudyGallery.jsx';

export default function KarpStudy() {
  return (
    <CaseStudyLayout title="Karp" tags={['Figma', 'Generate']} year="Fall 2025" role="Product Designer">
      <CaseStudyHero src="/images/karp/hero.png" alt="Karp screens" />
      <CaseStudySection heading="Overview" body="Karp is a gamified volunteering platform..." />
      <CaseStudyGallery images={[{ src: '/images/karp/1.png', alt: 'Screen 1' }]} />
    </CaseStudyLayout>
  );
}
```

## Adding a New Section Type
Create a new component file here (e.g. `CaseStudyQuote.jsx`) and document it in this README.
