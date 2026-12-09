'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const scopeConfigs = {
  construction: {
    label: 'Construction',
    finishLabel: 'CONSTRUCTION FINISH',
    rates: { Basic: 1650, Premium: 2350, Luxury: 3250 },
    desc: 'Includes RCC structure, masonry, plastering, waterproofing, MEP & basic external finishes.',
  },
  interior: {
    label: 'Interior',
    finishLabel: 'INTERIOR FINISH & JOINERY',
    rates: { Basic: 1150, Premium: 1650, Luxury: 2400 },
    desc: 'Includes POP false ceilings, modular kitchen, wardrobes, electrical lighting, painting & joinery.',
  },
  both: {
    label: 'Construction + Interior',
    finishLabel: 'TURNKEY FINISH PACKAGE',
    rates: { Basic: 2800, Premium: 4000, Luxury: 5650 },
    desc: 'Complete end-to-end build from foundation & RCC structure to modular kitchen, wardrobes & ceilings.',
  },
};

export default function EstimatorSection() {
  const [scope, setScope] = useState('construction');
  const [area, setArea] = useState('1500');
  const [kind, setKind] = useState('Premium');

  const sqFt = Number(area || 0);
  const config = scopeConfigs[scope];
  const rate = config.rates[kind];
  const estimate = Math.round((sqFt * rate) / 100000);

  const constEst = Math.round((sqFt * scopeConfigs.construction.rates[kind]) / 100000);
  const intEst = Math.round((sqFt * scopeConfigs.interior.rates[kind]) / 100000);
  const spread = scope === 'both' ? 3 : 2;

  return (
    <section className="estimator section-pad" id="estimator">
      <div className="estimator-intro">
        <span className="eyebrow light">04 / PLAN WITH CLARITY</span>
        <h2>
          A first look at
          <br />
          your <em>investment.</em>
        </h2>
        <p>
          Calculate an indicative budget for{' '}
          <strong>building construction</strong>,{' '}
          <strong>turnkey interiors</strong>, or a{' '}
          <strong>complete combined package</strong>. Final costs depend on
          site conditions, specifications and design.
        </p>
        <span className="estimate-disclaimer">
          Indicative estimate only · Not a final quotation
        </span>
      </div>

      <div className="estimator-box">
        <div className="estimator-top">
          <span>CONSTRUCTION &amp; INTERIOR COST ESTIMATOR</span>
          <span className="live-dot">● QUICK ESTIMATE</span>
        </div>

        <label>PROJECT SCOPE</label>
        <div className="scope-row">
          {Object.entries(scopeConfigs).map(([key, item]) => (
            <button
              key={key}
              type="button"
              className={scope === key ? 'choice selected' : 'choice'}
              onClick={() => setScope(key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <label>
          PROJECT BUILT-UP AREA{' '}
          <b>{sqFt.toLocaleString('en-IN')} sq. ft.</b>
        </label>
        <input
          type="range"
          min="500"
          max="6000"
          step="100"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />
        <div className="range-labels">
          <span>500 sq. ft.</span>
          <span>6,000 sq. ft.</span>
        </div>

        <label>{config.finishLabel}</label>
        <div className="choice-row">
          {['Basic', 'Premium', 'Luxury'].map((v) => (
            <button
              key={v}
              type="button"
              className={kind === v ? 'choice selected' : 'choice'}
              onClick={() => setKind(v)}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="estimate-result">
          <span>YOUR INDICATIVE {config.label.toUpperCase()} RANGE</span>
          <strong>
            ₹{Math.max(1, estimate - spread)}–{estimate + spread}{' '}
            <small>Lakh</small>
          </strong>
          <p>
            Based on an indicative rate of ₹{rate.toLocaleString('en-IN')} / sq. ft.
          </p>

          {scope === 'both' && (
            <div className="estimate-split">
              <div>
                <small>CONSTRUCTION</small>
                <b>
                  ~₹{constEst} Lakh (₹
                  {scopeConfigs.construction.rates[kind].toLocaleString('en-IN')}
                  /sq.ft)
                </b>
              </div>
              <div>
                <small>INTERIOR</small>
                <b>
                  ~₹{intEst} Lakh (₹
                  {scopeConfigs.interior.rates[kind].toLocaleString('en-IN')}
                  /sq.ft)
                </b>
              </div>
            </div>
          )}

          <p className="estimate-note">{config.desc}</p>
        </div>

        <Link className="btn btn-dark" href="/#contact">
          Discuss your project <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
