'use client';
import Link from 'next/link';
import { ArrowUpRight, Check, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal" onClick={onClose}>
      <button
        className="modal-close"
        onClick={onClose}
        aria-label="Close project details"
      >
        <X />
      </button>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div
          className="modal-image"
          style={{ backgroundImage: `url(${project.image})` }}
        />
        <div className="modal-info">
          <span className="eyebrow">{project.type}</span>
          <h2>{project.name}</h2>
          <p>{project.summary}</p>
          <div className="modal-specs">
            <div>
              <small>AREA</small>
              <b>{project.area}</b>
            </div>
            <div>
              <small>TIMELINE</small>
              <b>{project.duration}</b>
            </div>
            <div>
              <small>STATUS</small>
              <b>{project.status}</b>
            </div>
          </div>
          {project.scope && (
            <ul className="modal-scope">
              {project.scope.map((item) => (
                <li key={item}>
                  <Check size={14} /> <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          <Link href="/#contact" onClick={onClose} className="text-link">
            Enquire about a similar project <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
