'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  DoorClosed,
  HardHat,
  LayoutGrid,
  Sparkles,
  X,
} from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { magazineArticles } from '../data/siteData';

const categoryShelves = [
  {
    key: 'Construction',
    titleLead: 'Construction',
    titleItalic: 'guides',
    desc: 'Soil testing, BOQ transparency, MEP alignment, and passive cooling fundamentals before you pour your first slab.',
    icon: HardHat,
    tone: 'light',
  },
  {
    key: 'Modular Kitchens',
    titleLead: 'Modular Kitchen',
    titleItalic: 'gallery',
    desc: 'Ergonomic Indian kitchens engineered in BWP marine ply, quartz counters, fluted glass uppers, and breakfast bars.',
    icon: LayoutGrid,
    tone: 'forest',
  },
  {
    key: 'Wardrobes',
    titleLead: 'Wardrobes &',
    titleItalic: 'joinery',
    desc: 'Floor-to-ceiling sliding, hinged, and walk-in wardrobes detailed with brass inlays and integrated lighting.',
    icon: DoorClosed,
    tone: 'light',
  },
  {
    key: 'False Ceilings',
    titleLead: 'False Ceiling',
    titleItalic: 'design',
    desc: 'Gypsum POP perimeter coves, timber louvers, concealed curtain pelmets, and linear profile LEDs.',
    icon: Sparkles,
    tone: 'taupe',
  },
];

export default function MagazinePage() {
  const [reading, setReading] = useState(null);

  return (
    <main id="top">
      <SiteHeader />

      <section className="page-hero">
        <div className="page-hero-grid">
          <div>
            <span className="eyebrow light">
              <span /> THE BROTHERS MAGAZINE
            </span>
            <h1>
              Construction &amp;
              <br />
              <em>Interior Craft.</em>
            </h1>
          </div>
          <div>
            <p className="page-hero-copy">
              Curated visual guides from our civil engineers and interior
              architects — organized across Construction, Modular Kitchens,
              Wardrobes, and False Ceilings.
            </p>
            <div className="page-hero-meta">
              <span>01 · CONSTRUCTION</span>
              <span>02 · MODULAR KITCHENS</span>
              <span>03 · WARDROBES</span>
              <span>04 · FALSE CEILINGS</span>
            </div>
          </div>
        </div>
      </section>

      {categoryShelves.map((shelf) => {
        const Icon = shelf.icon;
        const items = magazineArticles.filter((a) => a.category === shelf.key);

        return (
          <section
            key={shelf.key}
            className={`mag-shelf mag-shelf-${shelf.tone}`}
          >
            <div className="mag-shelf-grid">
              <div className="mag-shelf-rail">
                <span className="mag-shelf-icon">
                  <Icon size={22} strokeWidth={1.7} />
                </span>
                <h2>
                  {shelf.titleLead} <em>{shelf.titleItalic}</em>
                </h2>
                <p>{shelf.desc}</p>
              </div>

              <div className="mag-shelf-cards">
                {items.map((article) => (
                  <button
                    type="button"
                    className="mag-shelf-card"
                    key={article.slug}
                    onClick={() => setReading(article)}
                  >
                    <div
                      className="mag-shelf-img"
                      style={{ backgroundImage: `url(${article.image})` }}
                    />
                    <div className="mag-shelf-body">
                      <span className="mag-shelf-tag">
                        {article.category.toUpperCase()} · {article.readTime}
                      </span>
                      <h3>{article.title}</h3>
                      <p>{article.excerpt}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="quote-band">
        <div className="quote-mark">“</div>
        <blockquote>
          Informed clients build better homes. Every detail starts with{' '}
          <em>asking the right questions early.</em>
        </blockquote>
        <Link className="btn btn-dark" href="/construction">
          Explore construction services <ArrowUpRight size={16} />
        </Link>
      </section>

      <SiteFooter />

      {reading && (
        <div className="modal" onClick={() => setReading(null)}>
          <button
            className="modal-close"
            onClick={() => setReading(null)}
            aria-label="Close article"
          >
            <X />
          </button>
          <article
            className="article-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="article-modal-img"
              style={{ backgroundImage: `url(${reading.image})` }}
            />
            <div className="article-modal-body">
              <div className="mag-meta">
                <span>
                  {reading.division.toUpperCase()} · {reading.category.toUpperCase()}
                </span>
                <span>{reading.date}</span>
                <span>{reading.readTime}</span>
              </div>
              <h2>{reading.title}</h2>
              <p
                style={{
                  fontSize: '14.5px',
                  fontWeight: 600,
                  color: '#8a7856',
                  marginBottom: '18px',
                }}
              >
                {reading.author}
              </p>
              <p className="article-modal-lead">{reading.excerpt}</p>
              {reading.body.map((para, idx) => (
                <p className="article-modal-text" key={idx}>
                  {para}
                </p>
              ))}
              <div
                style={{
                  marginTop: '28px',
                  paddingTop: '18px',
                  borderTop: '1px solid var(--line)',
                }}
              >
                <Link
                  href="/#contact"
                  onClick={() => setReading(null)}
                  className="text-link"
                >
                  Discuss a project with our studio <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}
