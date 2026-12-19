'use client';

import { useId, useState } from 'react';
import { projects } from '../lib/content';
import './ProjectFolderCollection.css';

const groups = [
  { title: 'Games', subtitle: 'Flagship worlds', projects: projects.filter(project => project.collection === 'Games') },
  { title: 'Special Initiatives', subtitle: 'Beyond the games', projects: projects.filter(project => project.collection === 'Special Initiatives') }
];

const FAN = {
  1: [0],
  2: [-1, 1],
  3: [-1.4, 0, 1.4]
};

function GlassFolder({ group }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const count = group.projects.length;
  const countLabel = `${count} ${count === 1 ? 'project' : 'projects'}`;
  const fan = FAN[count] || group.projects.map((_, i) => i - (count - 1) / 2);

  // Touch screens have no hover: the first tap on a card opens the folder, the second follows the link.
  const onCardClick = event => {
    if (!open && typeof window !== 'undefined' && window.matchMedia('(min-width: 901px) and (hover: none)').matches) {
      event.preventDefault();
      setOpen(true);
    }
  };

  return <div
    className="kk-glass-folder"
    data-open={open || undefined}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}
  >
    <div className="kk-gf-glow" aria-hidden="true" />
    <div className="kk-gf-back" aria-hidden="true">
      <svg viewBox="0 0 460 300" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id={`${panelId}-b`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a5a1c" />
            <stop offset="1" stopColor="#3a2408" />
          </linearGradient>
        </defs>
        <path d="M26 0H196C210 0 218 6 226 16C234 26 242 30 256 30H434C448 30 458 40 458 54V274C458 290 448 300 432 300H28C12 300 2 290 2 274V26C2 10 12 0 26 0Z" fill={`url(#${panelId}-b)`} stroke="rgba(255,214,140,.38)" strokeWidth="1.5" />
      </svg>
    </div>

    <ul className="kk-gf-cards">
      {group.projects.map((project, i) => <li
        key={project.slug}
        className="kk-gf-card-slot"
        style={{ '--i': fan[i], '--n': i }}
      >
        <a className="kk-gf-card" href={`/projects/${project.slug}`} onClick={onCardClick} aria-label={`Open ${project.title}`}>
          <img src={project.image} alt={project.imageAlt} loading="lazy" draggable="false" />
          <span className="kk-gf-card-title">{project.title}</span>
        </a>
      </li>)}
    </ul>

    <button
      type="button"
      className="kk-gf-front"
      aria-expanded={open}
      aria-label={`${group.title} folder, ${countLabel}. ${open ? 'Close' : 'Open'} folder`}
      onClick={() => setOpen(value => !value)}
    >
      <span className="kk-gf-shadow" aria-hidden="true" />
      <span className="kk-gf-panel" aria-hidden="true" />
      <span className="kk-gf-count">{countLabel}</span>
      <span className="kk-gf-badge">
        <span className="kk-gf-avatar" aria-hidden="true"><img src="/images/kenyalangku/kenyalangku-logo.png" alt="" draggable="false" /></span>
        <span className="kk-gf-meta"><strong>{group.title}</strong><small>{group.subtitle}</small></span>
      </span>
    </button>
  </div>;
}

export default function ProjectFolderCollection({ compact = false }) {
  return <div className={`kk-folder-collections${compact ? ' kk-folder-collections--compact' : ''}`}>
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <clipPath id="kk-gf-clip" clipPathUnits="objectBoundingBox">
        <path d="M0.03 0H0.33C0.38 0 0.40 0.02 0.43 0.05C0.46 0.09 0.48 0.11 0.53 0.11H0.97Q1 0.11 1 0.17V0.94Q1 1 0.95 1H0.05Q0 1 0 0.94V0.06Q0 0 0.03 0Z" />
      </clipPath>
    </svg>
    {groups.map((group, index) => <section className="kk-folder-collection" key={group.title} aria-label={group.title}>
      {!compact && <div className="kk-folder-heading"><span>0{index + 1} / COLLECTION</span><h2>{group.title}</h2><p>{group.projects.length} {group.projects.length === 1 ? 'project' : 'projects'}</p></div>}
      <div className="kk-folder-art"><GlassFolder group={group} /></div>
      {compact && <div className="kk-folder-heading kk-folder-heading--below"><span>0{index + 1} / COLLECTION</span><h2>{group.title}</h2></div>}
    </section>)}
  </div>;
}
