'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Compass, Ruler } from 'lucide-react';

const cadPlans = {
  boringRoad: {
    id: 'boringRoad',
    tabLabel: '3BHK Residence • Boring Road',
    dwgCode: 'DWG-BCI-301',
    orientation: 'NORTH-EAST VASTU FACING',
    title: '3BHK Luxury Residence',
    subtitle: "Boring Road, Patna · Plot: 35' × 55' (1,925 sq.ft)",
    plotLen: "55'-0\" PLOT LENGTH",
    plotWid: "35'-0\" WIDTH",
    rooms: [
      { name: 'Formal Living & Foyer', vastu: 'NE / North', area: '420 sq.ft' },
      { name: 'Master Suite + Walk-in', vastu: 'South-West', area: '340 sq.ft' },
      { name: 'Modular Island Kitchen', vastu: 'South-East', area: '195 sq.ft' },
      { name: '2 Guest & Kids Bedrooms', vastu: 'NW / West', area: '460 sq.ft' },
      { name: 'Puja Mandir & Courtyard', vastu: 'North-East', area: '110 sq.ft' },
      { name: 'Covered Car Parking', vastu: 'East Front', area: '400 sq.ft' },
    ],
  },
  baileyRoad: {
    id: 'baileyRoad',
    tabLabel: 'G+2 Duplex Villa • Bailey Road',
    dwgCode: 'DWG-BCI-302',
    orientation: 'EAST VASTU FACING',
    title: 'G+2 Duplex Villa Plan',
    subtitle: "Bailey Road, Patna · Plot: 45' × 65' (2,925 sq.ft)",
    plotLen: "65'-0\" PLOT LENGTH",
    plotWid: "45'-0\" WIDTH",
    rooms: [
      { name: 'Double-Height Living Hall', vastu: 'North-East', area: '520 sq.ft' },
      { name: 'Master Villa Suite', vastu: 'South-West', area: '410 sq.ft' },
      { name: 'Island Kitchen & Utility', vastu: 'South-East', area: '260 sq.ft' },
      { name: 'Parents & Guest Suites', vastu: 'North-West', area: '480 sq.ft' },
      { name: 'Staircase & Atrium Lift', vastu: 'Center / South', area: '245 sq.ft' },
      { name: 'Lawn Porch & 2-Car Bay', vastu: 'East Front', area: '510 sq.ft' },
    ],
  },
  frazerRoad: {
    id: 'frazerRoad',
    tabLabel: 'Executive Lounge • Frazer Road',
    dwgCode: 'DWG-BCI-303',
    orientation: 'NORTH VASTU FACING',
    title: 'Executive Lounge & Suite',
    subtitle: "Frazer Road, Patna · Floor: 40' × 70' (2,800 sq.ft)",
    plotLen: "70'-0\" FLOOR LENGTH",
    plotWid: "40'-0\" WIDTH",
    rooms: [
      { name: 'Arrival Reception & Lobby', vastu: 'North Entry', area: '460 sq.ft' },
      { name: 'Director Cabin & Lounge', vastu: 'South-West', area: '540 sq.ft' },
      { name: '12-Seater Boardroom', vastu: 'North-West', area: '480 sq.ft' },
      { name: 'CAD & Architectural Studio', vastu: 'East Zone', area: '620 sq.ft' },
      { name: 'Material Sample Library', vastu: 'North-East', area: '380 sq.ft' },
      { name: 'Executive Pantry & Store', vastu: 'South-East', area: '320 sq.ft' },
    ],
  },
};

function BlueprintSvg({ planKey, showVastu, showDims }) {
  const plan = cadPlans[planKey];

  return (
    <svg
      viewBox="0 0 760 440"
      role="img"
      aria-label={`${plan.title} 2D CAD Blueprint`}
      className="cad-svg"
    >
      <defs>
        <pattern
          id="cadFineGrid"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="rgba(56, 189, 248, 0.08)"
            strokeWidth="0.7"
          />
        </pattern>
      </defs>

      <rect x="0" y="0" width="760" height="440" fill="url(#cadFineGrid)" />

      {/* Outer Plot Dimension Callouts */}
      {showDims && (
        <g fill="#7dd3fc" stroke="#38bdf8" strokeWidth="1" opacity="0.9">
          {/* Top Plot Length */}
          <line x1="90" y1="54" x2="680" y2="54" strokeDasharray="3 3" />
          <line x1="90" y1="46" x2="90" y2="62" />
          <line x1="680" y1="46" x2="680" y2="62" />
          <rect x="315" y="42" width="140" height="18" fill="#0b1921" stroke="none" />
          <text
            x="385"
            y="54"
            textAnchor="middle"
            stroke="none"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="1.2"
          >
            {plan.plotLen}
          </text>

          {/* Left Plot Width (Vertical) */}
          <line x1="64" y1="74" x2="64" y2="384" strokeDasharray="3 3" />
          <line x1="56" y1="74" x2="72" y2="74" />
          <line x1="56" y1="384" x2="72" y2="384" />
          <text
            x="48"
            y="229"
            textAnchor="middle"
            stroke="none"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="1.2"
            transform="rotate(-90 48 229)"
          >
            {plan.plotWid}
          </text>
        </g>
      )}

      {/* Double-line 9" Outer Structural Walls */}
      <rect
        x="90"
        y="74"
        width="590"
        height="310"
        fill="rgba(12, 31, 41, 0.55)"
        stroke="#38bdf8"
        strokeWidth="2.5"
      />
      <rect
        x="96"
        y="80"
        width="578"
        height="298"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="1.2"
      />

      {planKey === 'boringRoad' && (
        <g>
          {/* Internal Wall Divisions matching screenshot layout */}
          <line x1="305" y1="74" x2="305" y2="278" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="505" y1="74" x2="505" y2="384" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="90" y1="278" x2="505" y2="278" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="505" y1="242" x2="680" y2="242" stroke="#38bdf8" strokeWidth="2.2" />

          {/* Living Hall Sofa + Coffee Table CAD Linework */}
          <rect x="114" y="96" width="168" height="32" fill="none" stroke="#7dd3fc" strokeWidth="1" />
          <rect x="114" y="138" width="32" height="84" fill="none" stroke="#7dd3fc" strokeWidth="1" />
          <rect x="164" y="150" width="84" height="44" fill="none" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="3 3" />
          <text x="198" y="242" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="700" letterSpacing="1">
            LIVING HALL
          </text>
          {showDims && (
            <text x="198" y="258" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
              21&apos;-0&quot; × 20&apos;-0&quot;
            </text>
          )}

          {/* SE Kitchen & Dining + Circular Table */}
          <circle cx="405" cy="186" r="24" fill="none" stroke="#7dd3fc" strokeWidth="1.1" />
          <text x="405" y="248" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="700" letterSpacing="0.9">
            SE KITCHEN &amp; DINING
          </text>

          {/* Master Suite (SW) */}
          <rect x="530" y="98" width="126" height="106" fill="none" stroke="#7dd3fc" strokeWidth="1" />
          <rect x="538" y="106" width="110" height="90" fill="none" stroke="#7dd3fc" strokeWidth="0.8" opacity="0.7" />
          {showDims && (
            <text x="593" y="152" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
              18&apos;-0&quot; × 18&apos;-10&quot;
            </text>
          )}
          <text x="593" y="224" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="700" letterSpacing="0.9">
            MASTER SUITE (SW)
          </text>

          {/* Bedroom 02 */}
          <rect x="538" y="260" width="110" height="84" fill="none" stroke="#7dd3fc" strokeWidth="1" />
          <text x="593" y="362" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="700" letterSpacing="0.9">
            BEDROOM 02
          </text>

          {/* Double Car Parking & NE Foyer */}
          <text x="365" y="346" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="700" letterSpacing="0.8">
            DOUBLE CAR PARKING &amp; FOYER
          </text>

          {/* Vastu Zone Callout Boxes */}
          {showVastu && (
            <g>
              <rect
                x="334"
                y="94"
                width="142"
                height="42"
                fill="rgba(245, 158, 11, 0.14)"
                stroke="#f59e0b"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text x="405" y="119" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700" letterSpacing="0.9">
                AGNI (SE) KITCHEN
              </text>

              <rect
                x="104"
                y="296"
                width="126"
                height="40"
                fill="rgba(245, 158, 11, 0.14)"
                stroke="#f59e0b"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text x="167" y="320" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700" letterSpacing="0.9">
                NE PUJA / ENTRY
              </text>
            </g>
          )}
        </g>
      )}

      {planKey === 'baileyRoad' && (
        <g>
          {/* Duplex Villa 3-Column Layout */}
          <line x1="295" y1="74" x2="295" y2="275" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="490" y1="74" x2="490" y2="384" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="90" y1="275" x2="490" y2="275" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="490" y1="230" x2="680" y2="230" stroke="#38bdf8" strokeWidth="2.2" />

          {/* Double-Height Living */}
          <rect x="114" y="96" width="154" height="30" fill="none" stroke="#7dd3fc" strokeWidth="1" />
          <rect x="150" y="142" width="84" height="44" fill="none" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="3 3" />
          <text x="192" y="236" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="700" letterSpacing="1">
            DOUBLE-HEIGHT LIVING
          </text>
          {showDims && (
            <text x="192" y="252" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
              22&apos;-0&quot; × 24&apos;-0&quot;
            </text>
          )}

          {/* Stair Atrium & Island Kitchen */}
          <g stroke="#7dd3fc" strokeWidth="1" fill="none">
            {[0, 1, 2, 3, 4].map((s) => (
              <line key={s} x1={325 + s * 12} y1="158" x2={325 + s * 12} y2="210" />
            ))}
            <rect x="320" y="158" width="60" height="52" />
            <circle cx="430" cy="184" r="22" />
          </g>
          <text x="392" y="246" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="700" letterSpacing="0.9">
            ATRIUM &amp; ISLAND KITCHEN
          </text>

          {/* Master Villa Suite */}
          <rect x="520" y="96" width="130" height="96" fill="none" stroke="#7dd3fc" strokeWidth="1" />
          {showDims && (
            <text x="585" y="148" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
              19&apos;-6&quot; × 21&apos;-0&quot;
            </text>
          )}
          <text x="585" y="214" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="700" letterSpacing="0.9">
            MASTER VILLA SUITE
          </text>

          {/* Parents Suite */}
          <rect x="528" y="250" width="114" height="86" fill="none" stroke="#7dd3fc" strokeWidth="1" />
          <text x="585" y="360" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="700" letterSpacing="0.9">
            PARENTS SUITE (NW)
          </text>

          {/* Lawn Porch & 2-Car Bay */}
          <text x="364" y="346" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="700" letterSpacing="0.8">
            EAST LAWN PORCH &amp; 2-CAR BAY
          </text>

          {showVastu && (
            <g>
              <rect
                x="324"
                y="94"
                width="138"
                height="40"
                fill="rgba(245, 158, 11, 0.14)"
                stroke="#f59e0b"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text x="393" y="118" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">
                AGNI (SE) ISLAND
              </text>
              <rect
                x="104"
                y="296"
                width="126"
                height="40"
                fill="rgba(245, 158, 11, 0.14)"
                stroke="#f59e0b"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text x="167" y="320" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">
                EAST FOYER ENTRY
              </text>
            </g>
          )}
        </g>
      )}

      {planKey === 'frazerRoad' && (
        <g>
          {/* Executive Lounge Commercial CAD Layout */}
          <line x1="290" y1="74" x2="290" y2="275" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="485" y1="74" x2="485" y2="384" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="90" y1="275" x2="485" y2="275" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="485" y1="238" x2="680" y2="238" stroke="#38bdf8" strokeWidth="2.2" />

          {/* Reception & Lounge */}
          <rect x="114" y="100" width="150" height="28" fill="none" stroke="#7dd3fc" strokeWidth="1" />
          <rect x="134" y="148" width="110" height="44" fill="none" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="3 3" />
          <text x="190" y="236" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="700" letterSpacing="1">
            RECEPTION &amp; LOUNGE
          </text>
          {showDims && (
            <text x="190" y="252" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
              20&apos;-0&quot; × 23&apos;-0&quot;
            </text>
          )}

          {/* 12-Seater Boardroom */}
          <rect x="322" y="144" width="132" height="58" rx="10" fill="none" stroke="#7dd3fc" strokeWidth="1.1" />
          <text x="388" y="246" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="700" letterSpacing="0.9">
            12-SEATER BOARDROOM
          </text>

          {/* Director Cabin */}
          <rect x="520" y="96" width="130" height="98" fill="none" stroke="#7dd3fc" strokeWidth="1" />
          {showDims && (
            <text x="585" y="148" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
              20&apos;-0&quot; × 27&apos;-0&quot;
            </text>
          )}
          <text x="585" y="218" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="700" letterSpacing="0.9">
            DIRECTOR SUITE (SW)
          </text>

          {/* Sample Library */}
          <rect x="528" y="254" width="114" height="82" fill="none" stroke="#7dd3fc" strokeWidth="1" />
          <text x="585" y="360" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="700" letterSpacing="0.9">
            MATERIAL LIBRARY
          </text>

          {/* CAD Studio Bay */}
          <text x="362" y="346" textAnchor="middle" fill="#f1f5f9" fontSize="9.8" fontWeight="700" letterSpacing="0.7">
            CAD STUDIO &amp; FOYER BAY
          </text>

          {showVastu && (
            <g>
              <rect
                x="320"
                y="94"
                width="136"
                height="38"
                fill="rgba(245, 158, 11, 0.14)"
                stroke="#f59e0b"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text x="388" y="117" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">
                PANTRY &amp; UTILITY (SE)
              </text>
              <rect
                x="104"
                y="296"
                width="126"
                height="40"
                fill="rgba(245, 158, 11, 0.14)"
                stroke="#f59e0b"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text x="167" y="320" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">
                NORTH ENTRY LOBBY
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

export default function CadStudioSection() {
  const [planKey, setPlanKey] = useState('boringRoad');
  const [showVastu, setShowVastu] = useState(true);
  const [showDims, setShowDims] = useState(true);

  const plan = cadPlans[planKey];

  return (
    <section className="cad-studio section-pad" id="cad-studio">
      <div className="cad-head">
        <div>
          <span className="eyebrow">
            <span /> INTERACTIVE CAD &amp; VASTU STUDIO
          </span>
          <h2>
            Explore Our <em>2D Floor Plans.</em>
          </h2>
        </div>

        <div className="cad-tabs" role="tablist" aria-label="2D Floor Plan Selector">
          {Object.values(cadPlans).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={planKey === item.id}
              className={planKey === item.id ? 'cad-tab active' : 'cad-tab'}
              onClick={() => setPlanKey(item.id)}
            >
              {item.tabLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="cad-grid">
        <div className="cad-viewport">
          <div className="cad-toolbar">
            <div className="cad-dwg">
              <b>{plan.dwgCode}</b> <span>{'//'} {plan.orientation}</span>
            </div>
            <div className="cad-toggles">
              <button
                type="button"
                className={showVastu ? 'cad-toggle vastu on' : 'cad-toggle'}
                onClick={() => setShowVastu(!showVastu)}
              >
                <Compass size={13} /> Vastu Zones: {showVastu ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className={showDims ? 'cad-toggle dims on' : 'cad-toggle'}
                onClick={() => setShowDims(!showDims)}
              >
                <Ruler size={13} /> Dimensions: {showDims ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <div className="cad-svg-wrap">
            <BlueprintSvg
              planKey={planKey}
              showVastu={showVastu}
              showDims={showDims}
            />
          </div>

          <div className="cad-legend">
            <div className="cad-legend-items">
              <span>
                <i className="swatch-wall" /> 9&quot; Load / Brick Wall
              </span>
              <span>
                <i className="swatch-vastu" /> Vastu Zone Axis
              </span>
            </div>
            <span>DRAWN BY: BROTHERS ARCHITECTURAL STUDIO, FRAZER ROAD</span>
          </div>
        </div>

        <aside className="cad-schedule">
          <div>
            <span className="eyebrow">ARCHITECTURAL SCHEDULE</span>
            <h3>{plan.title}</h3>
            <p className="cad-sub">{plan.subtitle}</p>

            <div className="cad-rooms">
              {plan.rooms.map((room) => (
                <div className="cad-room-row" key={room.name}>
                  <div>
                    <b>{room.name}</b>
                    <small>Vastu: {room.vastu}</small>
                  </div>
                  <div className="cad-room-dims">
                    <span>{room.area}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cad-schedule-foot">
            <div className="cad-cert">
              <span>VASTU COMPLIANCE:</span>
              <b>
                <CheckCircle2 size={14} /> 100% CERTIFIED
              </b>
            </div>
            <Link className="btn btn-dark cad-cta" href="/#contact">
              Request Custom 2D Plan For Your Plot <ArrowUpRight size={15} />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
