import React from 'react';
import { useState, useEffect, useRef } from 'react';
import { useIntersect, useScrollProgress, useTilt, Reveal, CountUp } from '../hooks';
import { Eyebrow } from '../components/Shared.jsx';

/* ============================================================
   NEXIRA — Services / Stats / Process / Industries
   ============================================================ */

const SVC_GLYPHS = {
  gis: (
    <svg className="svc-glyph" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="26" stroke="var(--accent)" strokeWidth="1.5" />
      <path d="M6 32h52M32 6v52" stroke="var(--accent)" strokeWidth="1" opacity="0.45" />
      <path d="M16 22c6 4 12 4 18 0s12-4 18 0M16 42c6 4 12 4 18 0s12-4 18 0" stroke="var(--accent-2)" strokeWidth="1.2" />
      <circle cx="22" cy="18" r="2.5" fill="var(--accent)" />
      <circle cx="44" cy="46" r="2.5" fill="var(--accent-2)" />
    </svg>
  ),
  it: (
    <svg className="svc-glyph" viewBox="0 0 64 64" fill="none">
      <rect x="8" y="14" width="48" height="32" rx="4" stroke="var(--accent)" strokeWidth="1.5" />
      <path d="M8 22h48" stroke="var(--accent)" strokeWidth="1" />
      <circle cx="14" cy="18" r="1.5" fill="var(--accent)" /><circle cx="20" cy="18" r="1.5" fill="var(--accent)" /><circle cx="26" cy="18" r="1.5" fill="var(--accent)" />
      <path d="M16 30l-4 4 4 4M28 30l4 4-4 4M22 28l-4 12" stroke="var(--accent-2)" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M40 30h12M40 36h8M40 42h10" stroke="var(--accent)" strokeWidth="1.2" />
    </svg>
  ),
  ai: (
    <svg className="svc-glyph" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="6" fill="var(--accent)" />
      <g stroke="var(--accent)" strokeWidth="1.2" fill="none">
        <circle cx="14" cy="14" r="4" /><circle cx="50" cy="14" r="4" />
        <circle cx="14" cy="50" r="4" /><circle cx="50" cy="50" r="4" />
        <circle cx="32" cy="8" r="3" /><circle cx="32" cy="56" r="3" />
        <circle cx="8" cy="32" r="3" /><circle cx="56" cy="32" r="3" />
      </g>
      <g stroke="var(--accent-2)" strokeWidth="1" opacity="0.7">
        <line x1="32" y1="32" x2="14" y2="14" /><line x1="32" y1="32" x2="50" y2="14" />
        <line x1="32" y1="32" x2="14" y2="50" /><line x1="32" y1="32" x2="50" y2="50" />
        <line x1="32" y1="32" x2="32" y2="8" /><line x1="32" y1="32" x2="32" y2="56" />
        <line x1="32" y1="32" x2="8" y2="32" /><line x1="32" y1="32" x2="56" y2="32" />
      </g>
    </svg>
  ),
};

const SERVICES = [
  {
    key: "gis", num: "01", title: "GIS", desc: "High-resolution geospatial intelligence — from base-mapping to real-time spatial analytics built on open standards.",
    items: ["Custom map dashboards", "Cadastral & LULC mapping", "Remote sensing & NDVI", "3D city & digital twin", "Spatial data engineering"]
  },
  {
    key: "it", num: "02", title: "IT", desc: "Cloud-native software that scales spatial intelligence from a single map view to a planet-wide platform.",
    items: ["Web & mobile applications", "Geo-API & data pipelines", "Cloud infrastructure / DevOps", "Enterprise integration", "Real-time IoT & sensors"]
  },
  {
    key: "ai", num: "03", title: "AI", desc: "Models that see, predict and explain — trained on imagery, sensors and ground truth from anywhere on earth.",
    items: ["Computer vision (satellite)", "Predictive land-use models", "Time-series & forecasting", "LLMs for geospatial chat", "MLOps & model monitoring"]
  },
];

function ServiceCard({ s, delay }) {
  const tiltRef = useTilt(8);
  const [ref, inView] = useIntersect();
  return (
    <article
      ref={(node) => { tiltRef.current = node; ref.current = node; }}
      className={`svc svc-${s.key} reveal-scale ${inView ? "in" : ""}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "scale(1)" : "scale(calc(1 - 0.08 * var(--anim-intensity, 1)))",
        transition: "opacity 0.9s var(--ease-out), transform 1s var(--ease-out)",
        transitionDelay: `${delay}ms`,
      }}
    >
      <span className="accent-bar" style={{ transform: inView ? "scaleX(1)" : "scaleX(0)" }} />
      <span className="svc-num">SERVICE / {s.num}</span>
      {SVC_GLYPHS[s.key]}
      <h3 className="svc-title">{s.title}</h3>
      <p className="svc-desc">{s.desc}</p>
      <ul className="svc-list">
        {s.items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>
    </article>
  );
}

function Services() {
  return (
    <section className="services" id="services" data-screen-label="03 Services">
      <div className="wrap">
        <div className="section-head">
          <Reveal><Eyebrow>B — Practice areas</Eyebrow></Reveal>
          <Reveal delay={120}>
            <h2 className="display h2">Three&nbsp;disciplines.<br />One&nbsp;<span style={{ fontStretch: "75%", fontStyle: "italic", color: "var(--accent)" }}>spatial system</span>.</h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="lede">Our practice fuses geographic intelligence with software engineering and machine learning — so every map is alive, every system is intelligent, and every decision is grounded in the real world.</p>
          </Reveal>
        </div>

        <div className="svc-grid">
          {SERVICES.map((s, i) => <ServiceCard key={s.key} s={s} delay={i * 120} />)}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   STATS
   ============================================================ */
function Stats() {
  const items = [
    { v: 120, suffix: "+", lbl: "Projects delivered", d: 0 },
    { v: 24, suffix: "", lbl: "Countries mapped", d: 1 },
    { v: 2.4, suffix: "M km²", lbl: "Surface analysed", decimals: 1, d: 2 },
    { v: 99.9, suffix: "%", lbl: "Pipeline uptime", decimals: 1, d: 3 },
  ];
  return (
    <section className="stats" data-screen-label="04 Stats">
      <div className="wrap">
        <div className="stats-grid">
          {items.map((it, i) => (
            <Reveal key={i} className="stat" delay={it.d * 120}>
              <div className="num">
                <CountUp to={it.v} decimals={it.decimals || 0} />
                {it.suffix && <span className="suf">{it.suffix}</span>}
              </div>
              <div className="lbl">{it.lbl}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PROCESS — Scroll-drawn SVG path with floating step cards
   ============================================================ */
function Process() {
  const [trackRef, progress] = useScrollProgress();
  const pathRef = useRef(null);
  const [len, setLen] = useState(2400);

  useEffect(() => {
    if (pathRef.current) setLen(pathRef.current.getTotalLength());
  }, []);

  const offset = len * (1 - Math.min(progress * 1.05, 1));

  const PATH = "M 500 40 C 420 40 350 140 350 250 C 350 360 650 420 650 500 C 650 580 350 680 350 750 C 350 820 650 880 650 950";

  const nodes = [
    { cx: 350, cy: 250, threshold: 0.18 },
    { cx: 650, cy: 500, threshold: 0.42 },
    { cx: 350, cy: 750, threshold: 0.65 },
    { cx: 650, cy: 950, threshold: 0.85 },
  ];

  const steps = [
    {
      n: "01", h: "Discover", threshold: 0.18, side: "left", top: "25%",
      p: "We sit with stakeholders, walk the terrain, and frame the spatial questions worth answering. Every map starts as a real problem.",
      coord: "28.61°N · 77.21°E",
    },
    {
      n: "02", h: "Capture", threshold: 0.42, side: "right", top: "50%",
      p: "Satellite, drone, LiDAR, IoT and open data — collected, georeferenced and quality-controlled into a coherent layer stack.",
      coord: "12.97°N · 77.59°E",
    },
    {
      n: "03", h: "Model", threshold: 0.65, side: "left", top: "75%",
      p: "Spatial analytics and machine-learning models extract the signal — change detection, classification, forecasts and risk surfaces.",
      coord: "19.07°N · 72.88°E",
    },
    {
      n: "04", h: "Deliver", threshold: 0.85, side: "right", bottom: "5%",
      p: "Dashboards, APIs, alerts and reports built into the daily workflow of the people who decide — so insights compound, not gather dust.",
      coord: "22.57°N · 88.36°E",
    },
  ];

  return (
    <section className="process" id="process" data-screen-label="05 Process">
      <div className="process-track" ref={trackRef}>
        <div className="process-sticky">

          <div className="process-head">
            <div className="wrap">
              <Reveal><Eyebrow>C — How we work</Eyebrow></Reveal>
              <Reveal delay={120}>
                <h2 className="display h2">
                  From{" "}
                  <em style={{ fontStyle: "italic", fontStretch: "75%", color: "var(--accent)" }}>pixels</em>
                  <br />to decisions.
                </h2>
              </Reveal>
            </div>
          </div>

          <div className="process-canvas">

            <svg className="process-path-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none">
              <defs>
                <pattern id="proc-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M60 0L0 0 0 60" fill="none" stroke="rgba(46,232,180,0.04)" strokeWidth="1"/>
                </pattern>
              </defs>
              {/* Subtle grid */}
              <rect width="1000" height="1000" fill="url(#proc-grid)"/>
              {/* Geospatial meridian overlays */}
              <g fill="none" stroke="rgba(46,232,180,0.025)" strokeWidth="1">
                <ellipse cx="500" cy="500" rx="420" ry="460"/>
                <ellipse cx="500" cy="500" rx="260" ry="460"/>
                <line x1="500" y1="40" x2="500" y2="960"/>
                <line x1="80" y1="500" x2="920" y2="500"/>
              </g>
              {/* Ghost trail — always visible, very faint */}
              <path d={PATH} stroke="rgba(46,232,180,0.07)" strokeWidth="3" fill="none" strokeLinecap="round"/>
              {/* Animated draw path */}
              <path
                ref={pathRef}
                d={PATH}
                stroke="var(--accent)"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={len}
                strokeDashoffset={offset}
                style={{ filter: "drop-shadow(0 0 12px color-mix(in oklab, var(--accent) 55%, transparent))" }}
              />
              {/* Scan line tracks draw progress */}
              <line
                x1="0" y1={progress * 1000}
                x2="1000" y2={progress * 1000}
                stroke="rgba(46,232,180,0.055)"
                strokeWidth="1"
              />
              {/* Waypoint nodes */}
              {nodes.map((n, i) => (
                <g key={i} style={{ opacity: progress >= n.threshold ? 1 : 0, transition: "opacity 0.55s var(--ease-out)" }}>
                  <circle cx={n.cx} cy={n.cy} r="32" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.12"/>
                  <circle cx={n.cx} cy={n.cy} r="18" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.32"/>
                  <circle cx={n.cx} cy={n.cy} r="7"  fill="var(--accent)" style={{ filter: "drop-shadow(0 0 8px var(--accent))" }}/>
                  {/* Short tick extending toward the matching card */}
                  <line
                    x1={n.cx < 500 ? n.cx + 24 : n.cx - 24}
                    y1={n.cy}
                    x2={n.cx < 500 ? n.cx + 68 : n.cx - 68}
                    y2={n.cy}
                    stroke="var(--accent)" strokeWidth="1" opacity="0.28"
                  />
                </g>
              ))}
            </svg>

            {/* Floating step cards */}
            {steps.map((s) => {
              const active = progress >= s.threshold;
              const tx = active ? 0 : (s.side === "left" ? -22 : 22);
              const posStyle = s.top
                ? { top: s.top, transform: `translateY(-50%) translateX(${tx}px)` }
                : { bottom: s.bottom, transform: `translateX(${tx}px)` };
              return (
                <div
                  key={s.n}
                  className="process-step"
                  style={{
                    [s.side]: "var(--gutter)",
                    opacity: active ? 1 : 0,
                    transition: "opacity 0.7s var(--ease-out), transform 0.8s var(--ease-out)",
                    ...posStyle,
                  }}
                >
                  <div className="proc-num">{s.n}</div>
                  <h4>{s.h}</h4>
                  <p>{s.p}</p>
                  <div className="proc-coord">{s.coord}</div>
                </div>
              );
            })}

            {/* Scroll progress strip */}
            <div className="process-prog-strip">
              <div className="process-prog-fill" style={{ width: `${progress * 100}%` }}/>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   INDUSTRIES — image-reveal mask grid
   ============================================================ */
const INDUSTRIES = [
  { n: "01", h: "Urban & Smart Cities", p: "Digital twins, mobility, planning — the city as a live model.", img: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80", cls: "ind-1" },
  { n: "02", h: "Agriculture", p: "Crop health, yield forecasting and precision input maps.", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000&q=80", cls: "ind-2" },
  { n: "03", h: "Environment", p: "Forests, water, biodiversity, climate adaptation.", img: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900&q=80", cls: "ind-3" },
  { n: "04", h: "Utilities & Energy", p: "Network inventory, vegetation risk, grid intelligence.", img: "https://images.unsplash.com/photo-1504805572947-34fad45aed93?w=900&q=80", cls: "ind-4" },
  { n: "05", h: "Mining & Resources", p: "Volumetrics, change detection, tenement compliance.", img: "https://images.unsplash.com/photo-1494412519320-aa613df615a3?w=900&q=80", cls: "ind-5" },
  { n: "06", h: "Defence & Security", p: "Mission planning, terrain analysis, situational awareness.", img: "https://images.unsplash.com/photo-1474900078985-faab2a3df5cc?w=900&q=80", cls: "ind-6" },
];

function IndustryCard({ it }) {
  const [ref, inView] = useIntersect();
  return (
    <div
      ref={ref}
      className={`ind ${it.cls}`}
      style={{ "--rd": "0ms" }}
    >
      <div
        className="bg"
        style={{
          backgroundImage: `url('${it.img}')`,
          transform: inView ? "scale(1)" : "scale(1.08)",
          transition: "transform 1.4s var(--ease-out), filter 0.4s",
        }}
      />
      <div style={{
        position: "absolute", inset: 0, background: "var(--bg)",
        transformOrigin: "bottom",
        transform: inView ? "scaleY(0)" : "scaleY(1)",
        transition: "transform 1.2s var(--ease-out)",
        zIndex: 1, pointerEvents: "none",
      }} />
      <span className="num">{it.n}</span>
      <div className="cnt">
        <h5>{it.h}</h5>
        <p>{it.p}</p>
      </div>
    </div>
  );
}

function Industries() {
  return (
    <section className="industries" id="industries" data-screen-label="06 Industries">
      <div className="wrap">
        <div className="section-head">
          <Reveal><Eyebrow>D — Industries</Eyebrow></Reveal>
          <Reveal delay={120}>
            <h2 className="display h2">Built for the<br />ground beneath you.</h2>
          </Reveal>
        </div>

        <div className="industries-grid">
          {INDUSTRIES.map(it => <IndustryCard key={it.n} it={it} />)}
        </div>
      </div>
    </section>
  );
}



export { Services, Stats, Process, Industries };
