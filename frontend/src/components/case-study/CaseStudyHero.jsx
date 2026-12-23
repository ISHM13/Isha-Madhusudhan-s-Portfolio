/**
 * CaseStudyHero.jsx
 * Props: src, alt, caption (optional)
 * Put images in frontend/public/images/<project-slug>/
 */
export default function CaseStudyHero({ src, alt, caption }) {
  return (
    <figure className="w-full -mx-6 sm:-mx-10 overflow-hidden rounded-lg">
      <img src={src} alt={alt} className="w-full object-cover max-h-[500px]" />
      {caption && (
        <figcaption className="mt-2 mx-6 sm:mx-10 text-xs text-brand-muted text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
