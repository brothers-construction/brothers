'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Film,
  ShieldCheck,
  X,
} from 'lucide-react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

export default function CaseStudyDetail({ project, related }) {
  const [zoneFilter, setZoneFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const uniqueTags = Array.from(new Set(project.zones.map((z) => z.tag)));
  const showZoneFilters = project.zones.length > 6 && uniqueTags.length > 1;
  const visibleZones =
    zoneFilter === 'All'
      ? project.zones
      : project.zones.filter((z) => z.tag === zoneFilter);

  const openLightbox = (index) => setLightboxIdx(index);
  const closeLightbox = () => setLightboxIdx(null);
  const stepLightbox = (delta) =>
    setLightboxIdx(
      (curr) => (curr + delta + visibleZones.length) % visibleZones.length
    );

  const activeZone =
    lightboxIdx !== null ? visibleZones[lightboxIdx] : null;

  const projectVideos = project.videos || (project.video ? [{ title: 'Site Walkthrough', src: project.video, poster: project.videoPoster || project.image }] : []);
  const hasVideos = projectVideos.length > 0;

  return (
    <main id="top">
      <SiteHeader />

      <section className="case-hero">
        <div className="case-breadcrumb">
          <Link href="/projects" className="case-back">
            <ArrowLeft size={14} /> BACK TO PROJECTS
          </Link>
          <span className="case-verified-pill">
            <ShieldCheck size={13} /> VERIFIED SITE
          </span>
        </div>

        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <span className="eyebrow light">
              <span /> CASE STUDY · {project.location.toUpperCase()}
            </span>
            <h1>{project.name}</h1>
            <p className="case-lead">{project.summary}</p>

            <div className="case-metrics">
              <div>
                <small>CATEGORY</small>
                <b>{project.tag}</b>
              </div>
              <div>
                <small>BUILT-UP AREA</small>
                <b>{project.area}</b>
              </div>
              <div>
                <small>TIMELINE</small>
                <b>{project.duration}</b>
              </div>
              <div>
                <small>DELIVERY</small>
                <b>{project.zonesLabel}</b>
              </div>
            </div>

            <div className="case-hero-actions">
              <Link className="btn btn-gold" href="/#contact">
                Enquire for a similar project <ArrowUpRight size={16} />
              </Link>
              <a className="text-link light-link" href="#zones">
                Explore {project.zones.length} delivered views
              </a>
            </div>
          </div>

          <div className="case-hero-visual">
            <div
              className="case-hero-img"
              style={{ backgroundImage: `url(${project.image})` }}
            />
          </div>
        </div>
      </section>

      <section className="case-overview section-pad">
        <div className="case-overview-grid">
          <div className="case-narrative">
            <span className="eyebrow">01 / PROJECT BRIEF &amp; EXECUTION</span>
            <h2>
              Designed for flow.
              <br />
              <em>Built for longevity.</em>
            </h2>
            <p className="lead" style={{ marginTop: '24px' }}>
              {project.narrative}
            </p>

            <div className="case-spec-table">
              {project.specs.map((spec) => (
                <div className="case-spec-row" key={spec.label}>
                  <span>{spec.label}</span>
                  <b>{spec.value}</b>
                </div>
              ))}
            </div>
          </div>

          <aside className="case-scope-card">
            <div className="case-scope-head">
              <span>SCOPE DELIVERED</span>
              <small>{project.status.toUpperCase()}</small>
            </div>
            <ul>
              {project.scope.map((item) => (
                <li key={item}>
                  <span className="case-scope-check">
                    <Check size={14} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="case-scope-foot">
              <Link className="btn btn-dark" href="/#contact">
                Request turnkey proposal <ArrowUpRight size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {hasVideos && (
        <section className="case-video-band section-pad">
          <div className="section-head" style={{ marginBottom: '36px' }}>
            <div>
              <span className="eyebrow light">
                <Film size={13} /> COMPLETED SITE WALKTHROUGHS
              </span>
              <h2 style={{ color: '#fff' }}>
                Walk through the
                <br />
                <em>finished interiors.</em>
              </h2>
            </div>
            <p style={{ color: '#cfd4cd' }}>
              Recorded directly on site at handover — explore the completed
              interiors, architectural finishes, and execution details of{' '}
              {project.name}.
            </p>
          </div>

          <div
            className={
              projectVideos.length === 1
                ? 'case-videos-grid case-videos-single'
                : 'case-videos-grid'
            }
          >
            {projectVideos.map((vid, idx) => (
              <div className="case-video-card" key={vid.src}>
                <div className="case-video-frame">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={vid.poster}
                  >
                    <source src={vid.src} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                </div>
                <div className="case-video-caption">
                  <span>FILM 0{idx + 1}</span>
                  <h3>{vid.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="case-zones section-pad" id="zones">
        <div className="cs-head-bar" style={{ marginBottom: '34px' }}>
          <div>
            <span className="eyebrow">
              {hasVideos ? '03 / ZONES DELIVERED' : '02 / ZONES DELIVERED'}
            </span>
            <h2>
              Inside every{' '}
              <em>completed zone.</em>
            </h2>
          </div>

          {showZoneFilters ? (
            <div className="cs-filter-pills" role="tablist" aria-label="Filter site zones">
              {['All', ...uniqueTags].map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={zoneFilter === t}
                  className={zoneFilter === t ? 'cs-pill active' : 'cs-pill'}
                  onClick={() => {
                    setZoneFilter(t);
                    setLightboxIdx(null);
                  }}
                >
                  {t === 'All' ? `ALL (${project.zones.length})` : t.toUpperCase()}
                </button>
              ))}
            </div>
          ) : (
            <p className="case-zones-hint">
              Click any zone photograph below to inspect architectural lighting,
              glass partitions, and custom joinery in full view.
            </p>
          )}
        </div>

        <div className="zone-grid">
          {visibleZones.map((zone, idx) => (
            <button
              type="button"
              className="zone-card"
              key={`${zone.title}-${zone.image}`}
              onClick={() => openLightbox(idx)}
            >
              <div className="zone-img-wrap">
                <div
                  className="zone-img"
                  style={{ backgroundImage: `url(${zone.image})` }}
                />
                <span className="zone-index">
                  {String(idx + 1).padStart(2, '0')} · {zone.tag.toUpperCase()}
                </span>
              </div>
              <div className="zone-body">
                <h3>{zone.title}</h3>
                <p>{zone.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="case-more section-pad">
        <div className="section-head">
          <div>
            <span className="eyebrow">MORE CASE STUDIES</span>
            <h2>
              Continue exploring
              <br />
              <em>verified sites.</em>
            </h2>
          </div>
          <Link className="text-link" href="/projects">
            All projects <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="case-related-grid">
          {related.map((item) => (
            <Link
              href={`/projects/${item.slug}`}
              className="case-related-card"
              key={item.slug}
            >
              <div
                className="case-related-img"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="case-related-body">
                <span>{item.type}</span>
                <h3>{item.name}</h3>
                <span className="cap-link">
                  OPEN CASE STUDY <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />

      {activeZone && (
        <div className="modal" onClick={closeLightbox}>
          <button
            className="modal-close"
            onClick={closeLightbox}
            aria-label="Close zone preview"
          >
            <X />
          </button>
          <div className="zone-lightbox" onClick={(e) => e.stopPropagation()}>
            <div className="zone-lightbox-stage">
              <img src={activeZone.image} alt={activeZone.title} />
            </div>
            <div className="zone-lightbox-bar">
              <div>
                <span className="eyebrow">
                  ZONE {String(lightboxIdx + 1).padStart(2, '0')} OF{' '}
                  {String(visibleZones.length).padStart(2, '0')} ·{' '}
                  {activeZone.tag.toUpperCase()}
                </span>
                <h3>{activeZone.title}</h3>
                <p>{activeZone.desc}</p>
              </div>
              <div className="zone-lightbox-nav">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous zone"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next zone"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
