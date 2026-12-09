'use client';
import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

function BlueprintLayer() {
  return (
    <div className="ba-before-inner">
      <div className="ba-bp-head">
        <span>SHEET A-204 // LIVING &amp; DINING CAD</span>
        <span>SCALE 1:50</span>
      </div>

      <svg
        viewBox="0 0 600 320"
        className="ba-bp-svg"
        fill="none"
        stroke="#7dd3fc"
        strokeWidth="1.5"
      >
        <rect
          x="28"
          y="22"
          width="544"
          height="276"
          stroke="#38BDF8"
          strokeWidth="4"
        />
        <rect
          x="35"
          y="29"
          width="530"
          height="262"
          stroke="#38BDF8"
          strokeWidth="1"
          strokeDasharray="4 2"
        />
        <line x1="255" y1="22" x2="255" y2="215" strokeWidth="2.5" />
        <line x1="28" y1="215" x2="390" y2="215" strokeWidth="2.5" />
        <rect x="65" y="55" width="145" height="38" rx="4" stroke="#7DD3FC" />
        <rect x="65" y="102" width="38" height="82" rx="4" stroke="#7DD3FC" />
        <rect
          x="122"
          y="112"
          width="76"
          height="46"
          rx="2"
          stroke="#FDE047"
          strokeDasharray="3 3"
        />
        <line x1="425" y1="22" x2="425" y2="298" strokeWidth="2.5" />
        <rect x="448" y="52" width="98" height="108" stroke="#7DD3FC" />
        <rect x="270" y="38" width="138" height="30" stroke="#FDE047" />
        <circle cx="338" cy="142" r="32" stroke="#7DD3FC" />
        <text
          x="300"
          y="12"
          fill="#FDE047"
          stroke="none"
          fontSize="10"
          fontWeight="700"
          letterSpacing="0.8"
          textAnchor="middle"
        >
          48&apos;-0&quot; SPAN // VASTU NORTH-EAST ENTRY
        </text>
        <text
          x="140"
          y="190"
          fill="#38BDF8"
          stroke="none"
          fontSize="11.5"
          fontWeight="700"
          textAnchor="middle"
        >
          FORMAL LOUNGE 24&apos;×18&apos;
        </text>
        <text
          x="338"
          y="194"
          fill="#38BDF8"
          stroke="none"
          fontSize="10.5"
          fontWeight="700"
          textAnchor="middle"
        >
          DINING &amp; ISLAND
        </text>
        <text
          x="496"
          y="232"
          fill="#38BDF8"
          stroke="none"
          fontSize="10.5"
          fontWeight="700"
          textAnchor="middle"
        >
          MASTER SUITE
        </text>
      </svg>

      <div>
        <span className="ba-badge-before">2D TECHNICAL BLUEPRINT</span>
      </div>
    </div>
  );
}

function CompareSlider({
  ariaLabel,
  beforeImage,
  beforeBadge,
  afterImage,
  afterAlt,
  afterBadge,
  renderBefore,
}) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef(null);

  const updateFromClientX = (clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (!dragging) return;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      ref={containerRef}
      className="ba-container"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="slider"
      aria-label={ariaLabel}
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(pos)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPos((p) => Math.max(4, p - 4));
        if (e.key === 'ArrowRight') setPos((p) => Math.min(96, p + 4));
      }}
    >
      {/* RIGHT / AFTER LAYER */}
      <div className="ba-after-layer">
        <img src={afterImage} alt={afterAlt} draggable={false} />
        <span className="ba-badge-after">{afterBadge}</span>
      </div>

      {/* LEFT / BEFORE LAYER */}
      <div
        className="ba-before-layer"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        {renderBefore ? (
          renderBefore()
        ) : (
          <div className="ba-before-photo">
            <img src={beforeImage} alt={beforeBadge} draggable={false} />
            <span className="ba-badge-before-photo">{beforeBadge}</span>
          </div>
        )}
      </div>

      {/* Draggable Vertical Divider */}
      <div className="ba-divider" style={{ left: `${pos}%` }}>
        <div className="ba-handle">
          <MoveHorizontal size={16} />
        </div>
      </div>
    </div>
  );
}

export default function TransformationSlider() {
  return (
    <section className="ba-section section-pad" id="transformation">
      <div className="section-head" style={{ marginBottom: '54px' }}>
        <div>
          <span className="eyebrow">
            <span /> BEFORE &amp; AFTER TRANSFORMATIONS
          </span>
          <h2>
            From Raw Site &amp; CAD
            <br />
            to <em>Finished Reality.</em>
          </h2>
        </div>
        <p>
          Drag the slider on each showcase below to compare our civil
          construction execution and luxury interior fit-outs side by side.
        </p>
      </div>

      <div className="ba-stack">
        {/* 01. CONSTRUCTION BEFORE & AFTER */}
        <div className="ba-block">
          <div className="ba-copy">
            <span className="eyebrow">01 / CONSTRUCTION BEFORE &amp; AFTER</span>
            <h3>
              Structural Frame to <em>Finished Build.</em>
            </h3>
            <p className="ba-lead">
              Watch bare RCC columns, shuttering, and masonry transform into a
              weather-tight, architecturally finished residence delivered on
              schedule.
            </p>
            <div className="ba-cards">
              <div className="ba-info-card">
                <span className="ba-pill-2d">BEFORE // CIVIL</span>
                <p>RCC Structure, Shuttering, Brick Masonry &amp; MEP Rough-In</p>
              </div>
              <div className="ba-info-card ba-info-3d">
                <span className="ba-pill-3d">AFTER // BUILD</span>
                <p>Completed Exterior Elevation, Waterproofing &amp; Stone Facade</p>
              </div>
            </div>
          </div>

          <div className="ba-stage-wrap">
            <CompareSlider
              ariaLabel="Compare bare RCC construction site and completed residence"
              beforeImage="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=85"
              beforeBadge="BEFORE // RCC CONSTRUCTION SITE"
              afterImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85"
              afterAlt="Completed modern residential construction"
              afterBadge="AFTER // COMPLETED RESIDENCE"
            />
          </div>
        </div>

        {/* 02. INTERIOR BEFORE & AFTER */}
        <div className="ba-block">
          <div className="ba-copy">
            <span className="eyebrow">02 / INTERIOR BEFORE &amp; AFTER</span>
            <h3>
              2D Blueprint to <em>Luxury Living.</em>
            </h3>
            <p className="ba-lead">
              Compare our AutoCAD working drawing and lighting grid against the
              finished Italian marble, teak joinery, and profile-LED living
              lounge.
            </p>
            <div className="ba-cards">
              <div className="ba-info-card">
                <span className="ba-pill-2d">BEFORE // 2D CAD</span>
                <p>AutoCAD Working Drawing, Lighting Circuit &amp; Furniture Grid</p>
              </div>
              <div className="ba-info-card ba-info-3d">
                <span className="ba-pill-3d">AFTER // INTERIOR</span>
                <p>Executed Italian Marble &amp; Teak Wood Living Lounge</p>
              </div>
            </div>
          </div>

          <div className="ba-stage-wrap">
            <CompareSlider
              ariaLabel="Compare 2D interior blueprint and completed 3D luxury interior"
              afterImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
              afterAlt="Completed luxury living room interior"
              afterBadge="AFTER // COMPLETED LUXURY INTERIOR"
              renderBefore={() => <BlueprintLayer />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
