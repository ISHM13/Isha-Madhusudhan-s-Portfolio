import { Link, useLocation } from 'react-router-dom';

const links = [
  { label: 'Home',     to: '/' },
  { label: 'About',    to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Resume',   to: '/resume' },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-brand-bg/90 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-lg font-semibold tracking-tight hover:text-brand-accent">
          Isha Madhusudhan
        </Link>
        <ul className="flex items-center gap-6 text-sm">
          {links.map(({ label, to }) => (
            <li key={to}>
              <Link
                to={to}
                className={`hover:text-brand-accent transition-colors ${
                  pathname === to ? 'text-brand-accent font-medium' : 'text-brand-muted'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
