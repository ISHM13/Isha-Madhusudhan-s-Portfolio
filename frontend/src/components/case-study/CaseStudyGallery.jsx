/**
 * CaseStudyGallery.jsx
 * Props: images (Array<{src, alt, caption?}>), cols (2|3)
 */
const colMap = { 2: 'grid-cols-1 sm:grid-cols-2', 3: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3' };

export default function CaseStudyGallery({ images = [], cols = 3 }) {
  return (
    <div className={`grid gap-4 ${colMap[cols] ?? colMap[3]}`}>
      {images.map(({ src, alt, caption }, i) => (
        <figure key={i} className="overflow-hidden rounded-lg bg-brand-surface">
          <img src={src} alt={alt} className="w-full object-cover" loading="lazy" />
          {caption && <figcaption className="px-3 py-2 text-xs text-brand-muted">{caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
