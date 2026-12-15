'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Film, ShieldCheck } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { projects } from '../data/siteData';

const categories = ['All', 'Healthcare & Clinics', 'Luxury Interiors'];

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');

  const visible = projects.filter(
    (p) => filter === 'All' || p.tag === filter
  );

  return (
    <main id="top">
      <SiteHeader />

      <section className="page-hero">
        <div className="page-hero-grid">
          <div>
            <span className="eyebrow light">
              <span /> PORTFOLIO · VERIFIED SITES
            </span>
            <h1>
              Projects &amp;
              <br />
              <em>Case Studies.</em>
            </h1>
          </div>
          <div>
            <p className="page-hero-copy">
              Turnkey healthcare facilities, diagnostic wings, and executive
              corporate headquarters — documented zone by zone from MEP routing
              to bespoke stone and glass joinery.
            </p>
            <div className="page-hero-meta">
              <span>3 VERIFIED CASE STUDIES</span>
              <span>PATNA &amp; BIHAR REGION</span>
              <span>TURNKEY FIT-OUTS</span>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-section section-pad">
        <div className="cs-head-bar">
          <div>
            <span className="eyebrow">PORTFOLIO ARCHIVE</span>
            <h2>
              Selected{' '}
              <em>Case Studies</em>
            </h2>
          </div>

          <div className="cs-filter-pills" role="tablist" aria-label="Project categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={filter === cat ? 'cs-pill active' : 'cs-pill'}
                onClick={() => setFilter(cat)}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="cs-grid">
          {visible.map((p) => (
            <Link
              href={`/projects/${p.slug}`}
              className="cs-card"
              key={p.slug}
            >
              <div className="cs-img-wrap">
                <div
                  className="cs-img"
                  style={{ backgroundImage: `url(${p.image})` }}
                />
                {p.verified && (
                  <span className="cs-verified">
                    <ShieldCheck size={12} /> VERIFIED SITE
                  </span>
                )}
                <span className="cs-cat-tag">{p.tag}</span>
              </div>

              <div className="cs-body">
                <span className="cs-meta-eyebrow">{p.type}</span>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>

                <div className="cs-scope-tags">
                  {p.scope.slice(0, 2).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <div className="cs-card-foot">
                  <span className="cap-link">
                    OPEN CASE STUDY ({p.photoCount} PHOTOS) <ArrowRight size={14} />
                  </span>
                  <small>{p.area}</small>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="projects-foot">
          <span>SHOWING {visible.length} VERIFIED CASE STUDIES</span>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            <Link className="text-link" href="/construction">
              Explore construction capabilities <ArrowUpRight size={16} />
            </Link>
            <Link className="text-link" href="/#contact">
              Start a project <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="case-video-band section-pad">
        <div className="section-head" style={{ marginBottom: '36px' }}>
          <div>
            <span className="eyebrow light">
              <Film size={13} /> SITE WALKTHROUGH FILMS
            </span>
            <h2 style={{ color: '#fff' }}>
              Completed projects
              <br />
              <em>live site tours.</em>
            </h2>
          </div>
          <div>
            <p style={{ color: '#cfd4cd', marginBottom: '18px' }}>
              Watch our real handover walkthrough films from Independent House
              (left) and Al-Balushi Medical Center (right), showcasing completed
              ceilings, glass partitions, modular joinery, and finished rooms.
            </p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link
                className="btn btn-gold"
                href="/projects/independent-house"
              >
                Independent House (15 photos) <ArrowUpRight size={16} />
              </Link>
              <Link
                className="text-link light-link"
                href="/projects/al-balushi-medical-center"
                style={{ alignSelf: 'center' }}
              >
                Al-Balushi Medical Center (8 photos) <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="case-videos-grid">
          <div className="case-video-card">
            <div className="case-video-frame">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/images/independent-house/ih-01-living-hall-ceiling.jpg"
              >
                <source src="/videos/site-walkthrough.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </div>
            <div className="case-video-caption">
              <span>FILM 01 · INDEPENDENT HOUSE</span>
              <h3>Living Hall, Kitchen &amp; Suites Tour</h3>
            </div>
          </div>

          <div className="case-video-card">
            <div className="case-video-frame">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/images/al-balushi/al-balushi-8036.jpg"
              >
                <source src="/videos/site-walkthrough-2.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </div>
            <div className="case-video-caption">
              <span>FILM 02 · AL-BALUSHI MEDICAL CENTER</span>
              <h3>Diagnostic Wing, Lounge &amp; Corridors Tour</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="quote-band">
        <div className="quote-mark">“</div>
        <blockquote>
          Every finished site is a testament to{' '}
          <em>clean engineering, disciplined lighting and tactile surfaces.</em>
        </blockquote>
        <span>BROTHERS TURNKEY PORTFOLIO</span>
      </section>

      <SiteFooter />
    </main>
  );
}
