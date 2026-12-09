'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  HardHat,
  KeyRound,
  Layers,
  LayoutGrid,
  PencilRuler,
  Ruler,
  ShieldCheck,
  Sofa,
} from 'lucide-react';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import EstimatorSection from './components/EstimatorSection';
import ContactSection from './components/ContactSection';
import CadStudioSection from './components/CadStudioSection';
import TransformationSlider from './components/TransformationSlider';
import { heroSlides, projects, services } from './data/siteData';

const iconMap = {
  PencilRuler,
  Sofa,
  Building2,
  Ruler,
  LayoutGrid,
  Layers,
};

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const timer = window.setInterval(
      () => setActiveSlide((current) => (current + 1) % heroSlides.length),
      6500
    );
    return () => window.clearInterval(timer);
  }, []);

  const goToSlide = (index) =>
    setActiveSlide((index + heroSlides.length) % heroSlides.length);

  const visible = projects.filter(
    (p) => filter === 'All' || p.tag === filter
  );
  const currentSlide = heroSlides[activeSlide];

  return (
    <main id="top">
      <SiteHeader />

      <section className="hero" id="home">
        <div className="hero-slides" aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.image}
              className={`hero-image ${index === activeSlide ? 'is-active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            />
          ))}
        </div>
        <div className="hero-shade" />
        <div className="hero-content" key={activeSlide}>
          <p className="eyebrow light">
            <span /> {currentSlide.eyebrow}
          </p>
          <h1>
            {currentSlide.titleLine1}
            <br />
            {currentSlide.titlePrefix}
            <em>{currentSlide.titleEm}</em>
          </h1>
          <p className="hero-copy">{currentSlide.copy}</p>
          <div className="hero-actions">
            <Link className="btn btn-gold" href={currentSlide.primaryHref}>
              {currentSlide.primary} <ArrowUpRight size={16} />
            </Link>
            <Link
              className="text-link light-link"
              href={currentSlide.secondaryHref}
            >
              {currentSlide.secondary} <ArrowDownRight size={16} />
            </Link>
          </div>
        </div>

        <div className="hero-controls">
          <button
            className="hero-arrow"
            onClick={() => goToSlide(activeSlide - 1)}
            aria-label="Previous slide"
          >
            ←
          </button>
          <div className="hero-pagination">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.image}
                className={`hero-dot ${index === activeSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              >
                <span />
              </button>
            ))}
          </div>
          <button
            className="hero-arrow"
            onClick={() => goToSlide(activeSlide + 1)}
            aria-label="Next slide"
          >
            →
          </button>
          <span className="hero-count">
            0{activeSlide + 1} <i>/ 0{heroSlides.length}</i>
          </span>
        </div>

        <div className="hero-bottom">
          <span>
            0{activeSlide + 1} — 0{heroSlides.length} / SELECTED WORK
          </span>
          <span>FRAZER ROAD · PATNA · BIHAR</span>
          <a href="#about">
            SCROLL TO EXPLORE <ArrowDownRight size={14} />
          </a>
        </div>
        <div className="hero-side">DESIGN · BUILD · LIVE</div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="intro-main">
          <span className="eyebrow">
            <span /> 01 / THE STUDIO
          </span>
          <h2>
            Good spaces don&apos;t
            <br />
            happen by <em>accident.</em>
          </h2>
          <p className="intro-lead">
            We bring design thinking and construction expertise together to
            create places that feel considered, work beautifully and stand the
            test of time.
          </p>
          <div className="intro-actions">
            <Link className="btn btn-dark" href="/about">
              Explore our studio <ArrowUpRight size={15} />
            </Link>
            <Link className="text-link" href="/projects">
              View verified projects <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <aside className="intro-card">
          <div className="intro-card-head">
            <span>STUDIO DOSSIER // PATNA</span>
            <small>TURNKEY DESIGN &amp; BUILD</small>
          </div>

          <div
            className="intro-card-photo"
            style={{
              backgroundImage: "url('/images/site/living-hall-ceiling.jpg')",
            }}
          />

          <div className="intro-stats-row">
            <div>
              <strong>12+</strong>
              <span>Years Practice</span>
            </div>
            <div>
              <strong>68+</strong>
              <span>Projects Built</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>In-House Team</span>
            </div>
          </div>

          <div className="intro-card-foot">
            <span>A MORE THOUGHTFUL WAY TO CREATE YOUR SPACE.</span>
            <small>Fazal Imam Complex, Frazer Road, Patna</small>
          </div>
        </aside>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-head">
          <div>
            <span className="eyebrow">02 / ARCHITECTURAL &amp; CIVIL MASTERY</span>
            <h2>
              Six Pillars of
              <br />
              <em>Bespoke Craft.</em>
            </h2>
          </div>
          <p>
            Comprehensive turnkey architecture, civil construction, and
            interior craftsmanship managed under one roof.
          </p>
        </div>
        <div className="service-grid">
          {services.map((s) => {
            const Icon = iconMap[s.iconName] || Building2;
            return (
              <Link className="service-card" href={s.href} key={s.n}>
                <div className="service-card-top">
                  <span className="service-badge">
                    <Icon size={20} />
                  </span>
                  <span className="service-no">{s.n}</span>
                </div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-desc">{s.desc}</p>
                <span className="cap-link">
                  EXPLORE SCOPE <ArrowRight size={13} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="feature-band">
        <div className="feature-photo" />
        <div className="feature-copy">
          <span className="eyebrow light">A SINGLE, ACCOUNTABLE TEAM</span>
          <h2>
            Every stage.
            <br />
            <em>One standard.</em>
          </h2>
          <p>
            Design, planning, material selection and on-site execution —
            connected by one team, one clear process and a shared commitment to
            quality.
          </p>
          <Link className="text-link light-link" href="/construction">
            Explore construction services <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="feature-index">DESIGN / COORDINATE / DELIVER</div>
      </section>

      <CadStudioSection />
      <TransformationSlider />

      <section className="projects section-pad" id="projects">
        <div className="cs-head-bar" style={{ marginBottom: '36px' }}>
          <div>
            <span className="eyebrow">03 / PORTFOLIO</span>
            <h2>
              Projects &amp;{' '}
              <em>Case Studies</em>
            </h2>
          </div>
          <div className="cs-filter-pills">
            {['All', 'Healthcare & Clinics', 'Luxury Interiors'].map((f) => (
              <button
                key={f}
                type="button"
                className={filter === f ? 'cs-pill active' : 'cs-pill'}
                onClick={() => setFilter(f)}
              >
                {f.toUpperCase()}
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
          <span>VERIFIED SITE CASE STUDIES</span>
          <Link className="text-link" href="/projects">
            View full portfolio <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <EstimatorSection />

      <section className="process section-pad" id="process">
        <div className="section-head">
          <div>
            <span className="eyebrow">05 / OUR APPROACH</span>
            <h2>
              Clear steps.
              <br />
              <em>Confident decisions.</em>
            </h2>
          </div>
          <p>
            A well-run project starts with a well-defined process. We keep you
            informed, involved and in control.
          </p>
        </div>
        <div className="process-grid process-grid-5">
          <div className="process-step">
            <div className="process-step-top">
              <span>01</span>
              <span className="process-icon-box">
                <Compass size={18} />
              </span>
            </div>
            <h3>Discover</h3>
            <p>
              We listen, understand your brief, visit the site and align on
              your goals.
            </p>
          </div>
          <div className="process-step">
            <div className="process-step-top">
              <span>02</span>
              <span className="process-icon-box">
                <PencilRuler size={18} />
              </span>
            </div>
            <h3>Design</h3>
            <p>
              2D Vastu concepts, 3D elevations, materials and transparent
              budgets are crafted with you.
            </p>
          </div>
          <div className="process-step">
            <div className="process-step-top">
              <span>03</span>
              <span className="process-icon-box">
                <HardHat size={18} />
              </span>
            </div>
            <h3>Execution</h3>
            <p>
              Disciplined civil RCC, MEP routing, and bespoke interior joinery
              built strictly to drawings.
            </p>
          </div>
          <div className="process-step">
            <div className="process-step-top">
              <span>04</span>
              <span className="process-icon-box">
                <CheckCircle2 size={18} />
              </span>
            </div>
            <h3>Deliver</h3>
            <p>
              Our team coordinates every milestone with regular site updates
              and strict quality checks.
            </p>
          </div>
          <div className="process-step">
            <div className="process-step-top">
              <span>05</span>
              <span className="process-icon-box">
                <KeyRound size={18} />
              </span>
            </div>
            <h3>Handover</h3>
            <p>
              We walk through every detail and hand over a space ready to live
              in.
            </p>
          </div>
        </div>
      </section>

      <section className="quote-band">
        <div className="quote-mark">“</div>
        <blockquote>
          We believe the best spaces are not simply seen. They are{' '}
          <em>felt, lived in and remembered.</em>
        </blockquote>
        <span>THE BROTHERS APPROACH</span>
      </section>

      <ContactSection />
      <SiteFooter />
    </main>
  );
}
