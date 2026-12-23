/**
 * ProjectsPage.jsx  —  route: /projects
 * Data lives in src/data/projects.js — add projects there.
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects.js';
import Tag from '../components/ui/Tag.jsx';

function getAllTags(projects) {
  const tagSet = new Set();
  projects.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
  return ['All', ...Array.from(tagSet)];
}

export default function ProjectsPage() {
  const [activeTag, setActiveTag] = useState('All');
  const tags = getAllTags(projects);
  const filtered = activeTag === 'All' ? projects : projects.filter((p) => p.tags.includes(activeTag));

  return (
    <div className="section-container">
      <h1 className="section-heading">Projects</h1>
      <div className="flex flex-wrap gap-2 mb-10">
        {tags.map((tag) => (
          <button key={tag} onClick={() => setActiveTag(tag)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              activeTag === tag ? 'bg-brand-accent text-brand-bg' : 'bg-white/10 text-brand-muted hover:text-brand-text'
            }`}>
            {tag}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {filtered.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const { title, slug, year, description, tags, coverImage, caseStudy } = project;
  const inner = (
    <div className="group bg-brand-surface rounded-xl overflow-hidden border border-white/5 hover:border-brand-accent/40 transition-colors">
      {coverImage && (
        <div className="h-48 overflow-hidden bg-white/5">
          <img src={coverImage} alt={`${title} cover`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h2 className="font-semibold text-brand-text">{title}</h2>
          {year && <span className="text-xs text-brand-muted shrink-0">{year}</span>}
        </div>
        <p className="text-sm text-brand-muted mb-4 leading-relaxed line-clamp-3">{description}</p>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => <Tag key={tag} label={tag} />)}
        </div>
      </div>
    </div>
  );
  return caseStudy ? <Link to={`/projects/${slug}`}>{inner}</Link> : <div>{inner}</div>;
}
