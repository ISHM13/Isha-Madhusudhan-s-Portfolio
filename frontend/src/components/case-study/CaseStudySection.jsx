/**
 * CaseStudySection.jsx
 * Props: heading, body (string or JSX), imageSrc, imageAlt, imagePos ('right'|'bottom')
 */
export default function CaseStudySection({ heading, body, imageSrc, imageAlt = '', imagePos = 'bottom' }) {
  const isRight = imagePos === 'right' && imageSrc;
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4 text-brand-text">{heading}</h2>
      <div className={isRight ? 'grid grid-cols-1 md:grid-cols-2 gap-8 items-start' : ''}>
        <div className="text-brand-muted leading-relaxed space-y-3">
          {typeof body === 'string'
            ? body.split('\n').map((p, i) => <p key={i}>{p}</p>)
            : body}
        </div>
        {imageSrc && (
          <figure className={isRight ? '' : 'mt-6'}>
            <img src={imageSrc} alt={imageAlt} className="rounded-lg w-full object-cover" />
          </figure>
        )}
      </div>
    </section>
  );
}
