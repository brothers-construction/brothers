'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import EstimatorSection from '../components/EstimatorSection';
import CadStudioSection from '../components/CadStudioSection';
import TransformationSlider from '../components/TransformationSlider';
import { constructionCapabilities } from '../data/siteData';

export default function ConstructionPage() {
  const [activeCap, setActiveCap] = useState(null);

  return (
    <main id="top">
      <SiteHeader />

      <section className="page-hero">
        <div className="page-hero-grid">
          <div>
            <span className="eyebrow light">
              <span /> CAPABILITIES
            </span>
            <h1>
              Construction &amp;
              <br />
              <em>Interior Services.</em>
            </h1>
          </div>
          <div>
            <p className="page-hero-copy">
              Every project is executed under one roof — aligning structural
              drawings, MEP routing, and bespoke interior joinery from day one.
            </p>
            <div className="page-hero-meta">
              <span>IS-CODE STRUCTURAL DISCIPLINE</span>
              <span>WEEKLY SITE REPORTS</span>
              <span>ITEMIZED BOQ CLARITY</span>
            </div>
          </div>
        </div>
      </section>

      <section className="cap-section section-pad">
        <div className="section-head">
          <div>
            <span className="eyebrow">01 / EXECUTION DIVISIONS</span>
            <h2>
              Built with precision.
              <br />
              <em>Delivered on schedule.</em>
            </h2>
          </div>
          <p>
            Select any service below to inspect engineering standards,
            deliverables, and typical execution timelines.
          </p>
        </div>

        <div className="cap-grid">
          {constructionCapabilities.map((item) => (
            <article className="cap-card" key={item.id}>
              <div className="cap-img-wrap">
                <div
                  className="cap-img"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <span className="cap-badge">{item.badge}</span>
              </div>
              <div className="cap-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="cap-meta-row">
                  <span>{item.timeline}</span>
                  <span>{item.warranty}</span>
                </div>
                <button
                  type="button"
                  className="cap-link"
                  onClick={() => setActiveCap(item)}
                >
                  VIEW SCOPE &amp; DETAILS <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CadStudioSection />
      <TransformationSlider />

      <section className="process section-pad">
        <div className="section-head">
          <div>
            <span className="eyebrow">02 / SITE QUALITY PROTOCOL</span>
            <h2>
              How we build
              <br />
              <em>without surprises.</em>
            </h2>
          </div>
          <p>
            Strict engineering checklists and stage-wise sign-offs govern every
            foundation pour, masonry course, and finishing detail.
          </p>
        </div>
        <div className="process-grid">
          <div className="process-step">
            <span>01</span>
            <h3>Soil &amp; Survey</h3>
            <p>
              Geotechnical testing, contour mapping, and structural footing
              validation before excavation starts.
            </p>
          </div>
          <div className="process-step">
            <span>02</span>
            <h3>RCC &amp; Shell</h3>
            <p>
              Verified bar-bending schedules, cube testing, and laser-checked
              shuttering at every slab level.
            </p>
          </div>
          <div className="process-step">
            <span>03</span>
            <h3>MEP &amp; Proofing</h3>
            <p>
              Pressure-tested plumbing, concealed electrical conduits, and
              pond-tested wet-area waterproofing.
            </p>
          </div>
          <div className="process-step">
            <span>04</span>
            <h3>Finish &amp; Handover</h3>
            <p>
              Joinery installation, stone polishing, 120-point snag inspection,
              and as-built drawing handover.
            </p>
          </div>
        </div>
      </section>

      <EstimatorSection />

      <section className="quote-band">
        <div className="quote-mark">“</div>
        <blockquote>
          Strength is invisible when finished well—you simply feel it in{' '}
          <em>every quiet door, true wall and dry ceiling.</em>
        </blockquote>
        <Link className="btn btn-dark" href="/#contact">
          Request a site consultation <ArrowUpRight size={16} />
        </Link>
      </section>

      <SiteFooter />

      {activeCap && (
        <div className="modal" onClick={() => setActiveCap(null)}>
          <button
            className="modal-close"
            onClick={() => setActiveCap(null)}
            aria-label="Close scope details"
          >
            <X />
          </button>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div
              className="modal-image"
              style={{ backgroundImage: `url(${activeCap.image})` }}
            />
            <div className="modal-info">
              <span className="eyebrow">{activeCap.badge}</span>
              <h2>{activeCap.title}</h2>
              <p>{activeCap.desc}</p>
              <div className="modal-specs modal-specs-2">
                <div>
                  <small>TYPICAL TIMELINE</small>
                  <b>{activeCap.timeline}</b>
                </div>
                <div>
                  <small>ASSURANCE</small>
                  <b>{activeCap.warranty}</b>
                </div>
              </div>
              <ul className="modal-scope">
                {activeCap.highlights.map((h) => (
                  <li key={h}>
                    <Check size={14} /> <span>{h}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/#contact"
                onClick={() => setActiveCap(null)}
                className="text-link"
              >
                Request BOQ &amp; consultation <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
