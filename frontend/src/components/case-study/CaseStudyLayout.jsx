/**
 * CaseStudyLayout.jsx
 * Props: title, tags (string[]), year, role, children
 */
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Tag from '../ui/Tag.jsx';

export default function CaseStudyLayout({ title, tags = [], year, role, children }) {
  return (
    <article className="section-container max-w-3xl">
      <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-brand-muted hover:text-brand-text mb-8 group">
        <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
        All projects
      </Link>

      <h1 className="text-4xl font-bold tracking-tight mb-4">{title}</h1>

      <div className="flex flex-wrap items-center gap-3 mb-10 pb-10 border-b border-white/10">
        {tags.map((tag) => <Tag key={tag} label={tag} variant="accent" />)}
        {year && <span className="text-brand-muted text-sm">{year}</span>}
        {role && <span className="text-brand-muted text-sm">· {role}</span>}
      </div>

      <div className="space-y-16">{children}</div>
    </article>
  );
}
