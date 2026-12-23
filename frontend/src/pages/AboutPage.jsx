/**
 * AboutPage.jsx  —  route: /about
 * Content lives in src/data/about.js — edit there, not here.
 */
import { about } from '../data/about.js';
import Tag from '../components/ui/Tag.jsx';

export default function AboutPage() {
  return (
    <div className="section-container max-w-3xl">
      <h1 className="section-heading">About Me</h1>

      <div className="space-y-4 text-brand-muted leading-relaxed mb-12">
        {about.bio.map((p, i) => <p key={i}>{p}</p>)}
      </div>

      <section className="mb-12">
        <h2 className="text-lg font-semibold mb-4">Skills</h2>
        <div className="space-y-3">
          {about.skills.map(({ category, items }) => (
            <div key={category} className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-brand-muted w-28 shrink-0">{category}</span>
              {items.map((item) => <Tag key={item} label={item} />)}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4">Community & Interests</h2>
        <ul className="list-disc list-inside space-y-1 text-brand-muted">
          {about.community.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </section>
    </div>
  );
}
