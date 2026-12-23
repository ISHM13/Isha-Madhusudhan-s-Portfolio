const socials = [
  { label: 'GitHub',   href: 'https://github.com/' },   // TODO: add your handle
  { label: 'LinkedIn', href: 'https://linkedin.com/in/isha-madhusudhan' },
  { label: 'Email',    href: 'mailto:madhusudhan.i@northeastern.edu' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-brand-muted">
        <p>© {new Date().getFullYear()} Isha Madhusudhan</p>
        <ul className="flex items-center gap-6">
          {socials.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" className="hover:text-brand-accent transition-colors">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
