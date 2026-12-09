'use client';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import ContactSection from '../components/ContactSection';
import { studioStats, studioTeam, studioValues } from '../data/siteData';

export default function AboutPage() {
  return (
    <main id="top">
      <SiteHeader />

      <section className="page-hero">
        <div className="page-hero-grid">
          <div>
            <span className="eyebrow light">
              <span /> ABOUT US · THE STUDIO
            </span>
            <h1>
              Good spaces don&apos;t
              <br />
              happen by <em>accident.</em>
            </h1>
          </div>
          <div>
            <p className="page-hero-copy">
              Patna’s premier bespoke architectural, turnkey construction, and
              luxury interior design studio. Crafting generational landmarks
              across Bihar.
            </p>
            <div className="page-hero-meta">
              <span>FAZAL IMAM COMPLEX, 3RD FLOOR, FRAZER ROAD, PATNA - 800001</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-band">
        {studioStats.map((stat) => (
          <div className="stat-item" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="services section-pad">
        <div className="section-head">
          <div>
            <span className="eyebrow">01 / HOW WE THINK</span>
            <h2>
              One vision.
              <br />
              <em>One accountable team.</em>
            </h2>
          </div>
          <p>
            When design and construction operate in silos, homeowners pay the
            price in delays and compromises. We built Brothers Construction
            &amp; Interiors to bridge that gap.
          </p>
        </div>

        <div className="values-grid">
          {studioValues.map((val) => (
            <div className="value-card" key={val.no}>
              <span>{val.no}</span>
              <h3>{val.title}</h3>
              <p>{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cap-section section-pad">
        <div className="section-head">
          <div>
            <span className="eyebrow">02 / LEADERSHIP</span>
            <h2>
              The people behind
              <br />
              <em>every detail.</em>
            </h2>
          </div>
          <p>
            A multidisciplinary leadership team spanning architectural design,
            interior joinery, and structural execution.
          </p>
        </div>

        <div className="team-grid">
          {studioTeam.map((member) => (
            <article className="team-card" key={member.name}>
              <div
                className="team-img"
                style={{ backgroundImage: `url(${member.image})` }}
              />
              <div className="team-info">
                <h3>{member.name}</h3>
                <span>{member.role}</span>
                <p>{member.bio}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-foot">
          <span>BROTHERS CONSTRUCTION &amp; INTERIORS</span>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            <Link className="text-link" href="/projects">
              Explore our projects <ArrowUpRight size={16} />
            </Link>
            <Link className="text-link" href="/construction">
              View construction capabilities <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />
      <SiteFooter />
    </main>
  );
}
