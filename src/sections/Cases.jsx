import React from 'react';
import { useState, useCallback, useRef } from 'react';
import { useScroll, useParallax, Reveal, SplitText } from '../hooks';
import { Eyebrow, BtnPrimary, BtnGhost } from '../components/Shared.jsx';

/* ============================================================
   NEXIRA — Cases / Tech / Testimonials / Blog / CTA
   ============================================================ */

const CASES = [
  {
    num: "CASE / 01", chip: "URBAN / 2024",
    title: <>Bengaluru<br />Urban Twin</>,
    body: "A live 3D digital twin of 740 km² of metropolitan Bengaluru — fusing LiDAR, satellite, parcel and mobility data into a single decision surface used by planners, BWSSB and the metro authority.",
    meta: [["Surface", "740 km²"], ["Layers", "38"], ["Latency", "< 1.2 s"]],
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400&q=80",
    overlay: "contour",
  },
  {
    num: "CASE / 02", chip: "AGRI / 2024",
    title: <>Crop Yield<br />Forecast Engine</>,
    body: "Multi-temporal Sentinel-2 imagery + ground sensors + climate priors, fused in a transformer model to forecast paddy yield 90 days early across 4 districts — within 5.8% of harvest actuals.",
    meta: [["Districts", "4"], ["Accuracy", "94.2%"], ["Lead time", "90 days"]],
    img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1400&q=80",
    overlay: "heat",
    flip: true,
  },
  {
    num: "CASE / 03", chip: "CLIMATE / 2023",
    title: <>Coastal Risk<br />Atlas — Odisha</>,
    body: "15 years of multi-sensor shoreline change, fused with bathymetric and demographic layers to produce a parcel-level risk surface used by the State Disaster Management Authority for relocation planning.",
    meta: [["Coastline", "485 km"], ["Parcels", "2.1 M"], ["Scenarios", "6"]],
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400&q=80",
    overlay: "area",
  },
];

function CaseOverlay({ kind }) {
  if (kind === "contour") return (
    <svg className="case-svg" viewBox="0 0 400 300" preserveAspectRatio="none">
      <path d="M0,220 C80,180 120,260 200,210 C280,160 320,240 400,200" stroke="var(--accent)" strokeWidth="1.5" fill="none" opacity="0.8" />
      <path d="M0,250 C80,220 120,280 200,250 C280,220 320,270 400,240" stroke="var(--accent-2)" strokeWidth="1" fill="none" opacity="0.6" />
      <g fill="var(--accent)">
        <circle cx="80" cy="190" r="3" /><circle cx="200" cy="210" r="3" /><circle cx="320" cy="225" r="3" />
      </g>
    </svg>
  );
  if (kind === "heat") return (
    <svg className="case-svg" viewBox="0 0 400 300" preserveAspectRatio="none">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="var(--accent)" strokeWidth="0.5" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#grid)" />
      <g>
        <rect x="40" y="40" width="80" height="60" fill="var(--accent)" opacity="0.5" />
        <rect x="140" y="40" width="80" height="60" fill="var(--accent)" opacity="0.3" />
        <rect x="240" y="40" width="80" height="60" fill="var(--accent-2)" opacity="0.4" />
        <rect x="40" y="120" width="80" height="60" fill="var(--accent)" opacity="0.7" />
        <rect x="140" y="120" width="80" height="60" fill="var(--accent)" opacity="0.5" />
        <rect x="240" y="120" width="80" height="60" fill="var(--accent)" opacity="0.6" />
      </g>
    </svg>
  );
  return (
    <svg className="case-svg" viewBox="0 0 400 300" preserveAspectRatio="none">
      <path d="M40,260 L80,180 L120,200 L160,140 L200,160 L240,90 L280,120 L320,70 L360,100"
        stroke="var(--accent)" strokeWidth="2" fill="none" />
      <path d="M40,260 L80,180 L120,200 L160,140 L200,160 L240,90 L280,120 L320,70 L360,100 L360,300 L40,300 Z"
        fill="var(--accent)" opacity="0.15" />
    </svg>
  );
}

function CaseRow({ c }) {
  const layerRef = useParallax(-0.12);
  return (
    <article className="case">
      <div className="case-visual" style={c.flip ? { order: 2 } : null}>
        <div ref={layerRef} className="layer l0" style={{ backgroundImage: `url('${c.img}')` }} />
        <div className="layer l1" />
        <CaseOverlay kind={c.overlay} />
        <span className="meta-chip">{c.chip}</span>
      </div>
      <Reveal className="case-content" direction={c.flip ? "left" : "right"} style={c.flip ? { order: 1 } : null}>
        <div className="num">{c.num}</div>
        <h3>{c.title}</h3>
        <p>{c.body}</p>
        <div className="meta">
          {c.meta.map(([l, v]) => (
            <div key={l}><div className="l">{l}</div><div className="v">{v}</div></div>
          ))}
        </div>
      </Reveal>
    </article>
  );
}

function Cases() {
  const runwayRef = useRef(null);
  const [t, setT] = useState(0);

  useScroll(useCallback(() => {
    const el = runwayRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const total = el.offsetHeight - window.innerHeight;
    setT(Math.max(0, Math.min(1, -r.top / Math.max(1, total))));
  }, []));

  const n = CASES.length;
  const segments = Math.max(1, n - 1);

  return (
    <section className="cases" id="cases" data-screen-label="07 Cases">
      <div className="wrap">
        <div className="section-head">
          <Reveal><Eyebrow>E — Selected work</Eyebrow></Reveal>
          <Reveal delay={120}>
            <h2 className="display h2">Atlases of<br /><em style={{ fontStyle: "italic", fontStretch: "75%", color: "var(--accent)" }}>consequence</em>.</h2>
          </Reveal>
        </div>
      </div>

      <div className="cases-runway" ref={runwayRef} style={{ height: `${n * 100}vh` }}>
        <div className="cases-sticky">
          <div className="cases-progress">
            {CASES.map((_, i) => {
              const active = i <= Math.round(t * segments);
              return <span key={i} className={`cp-dot ${active ? "on" : ""}`} />;
            })}
            <span className="cp-count">{String(Math.min(n, Math.round(t * segments) + 1)).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
          </div>

          <div className="cases-stack">
            {CASES.map((c, i) => {
              // y starts at 100% for all except first
              let y = 100, scale = 1, rotation = 0;
              if (i === 0) {
                y = 0;
              } else {
                const enter = Math.max(0, Math.min(1, t * segments - (i - 1)));
                y = (1 - enter) * 100;
              }
              if (i < n - 1) {
                const exit = Math.max(0, Math.min(1, t * segments - i));
                scale = 1 - exit * 0.3;
                rotation = exit * 5;
              }
              return (
                <article
                  key={i}
                  className="case-card"
                  style={{
                    transform: `translateY(${y.toFixed(2)}%) scale(${scale.toFixed(3)}) rotate(${rotation.toFixed(2)}deg)`,
                    zIndex: i + 1,
                  }}
                >
                  <div className="case-card-bg" style={{ backgroundImage: `url('${c.img}')` }} />
                  <CaseOverlay kind={c.overlay} />
                  <div className="case-card-scrim" />

                  <div className="case-card-top">
                    <span className="case-card-chip">{c.chip}</span>
                    <span className="case-card-num">{c.num}</span>
                  </div>

                  <div className="case-card-content">
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                    <div className="case-card-meta">
                      {c.meta.map(([l, v]) => (
                        <div key={l}><div className="l">{l}</div><div className="v">{v}</div></div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   TECH STACK
   ============================================================ */
const TECH = [
  { n: "QGIS / ArcGIS", g: <><circle cx="16" cy="16" r="13" stroke="var(--accent)" /><path d="M3 16h26M16 3v26" stroke="var(--accent)" opacity="0.5" /></> },
  { n: "PostGIS", g: <><rect x="4" y="6" width="24" height="20" stroke="var(--accent)" rx="2" /><path d="M4 12h24" stroke="var(--accent)" /></> },
  { n: "Mapbox / MapLibre", g: <path d="M6 22l5-12 5 12M11 18h0M20 10v12M20 16h6" stroke="var(--accent)" strokeLinecap="round" strokeWidth="2" /> },
  { n: "Google Earth Engine", g: <path d="M4 16c4-8 20-8 24 0M4 16c4 8 20 8 24 0" stroke="var(--accent)" /> },
  { n: "Python / GDAL", g: <><circle cx="16" cy="16" r="3" fill="var(--accent)" /><circle cx="16" cy="16" r="10" stroke="var(--accent)" /></> },
  { n: "PyTorch", g: <path d="M8 8h16v16H8z M8 16h16M16 8v16" stroke="var(--accent)" /> },
  { n: "Sentinel / Landsat", g: <><path d="M4 22c4-12 20-12 24 0" stroke="var(--accent)" /><circle cx="16" cy="14" r="3" fill="var(--accent)" /></> },
  { n: "STAC / COG", g: <path d="M16 4l12 8-12 8L4 12z M4 20l12 8 12-8" stroke="var(--accent)" /> },
  { n: "React / Three.js", g: <><circle cx="10" cy="16" r="5" stroke="var(--accent)" /><circle cx="22" cy="16" r="5" stroke="var(--accent)" /></> },
  { n: "Docker / K8s", g: <rect x="6" y="6" width="20" height="20" stroke="var(--accent)" strokeDasharray="2 3" /> },
  { n: "AWS / GCP", g: <><path d="M16 4v24M4 16h24" stroke="var(--accent)" /><path d="M7 7l18 18M25 7L7 25" stroke="var(--accent)" opacity="0.4" /></> },
  { n: "FastAPI", g: <><path d="M6 12l10-6 10 6v8l-10 6L6 20z" stroke="var(--accent)" /><path d="M16 6v20" stroke="var(--accent)" opacity="0.4" /></> },
];

function Tech() {
  return (
    <section className="tech" id="tech" data-screen-label="08 Stack">
      <div className="wrap">
        <div className="section-head">
          <Reveal><Eyebrow>F — Toolchain</Eyebrow></Reveal>
          <Reveal delay={120}><h2 className="display h2">Standards in.<br />Decisions out.</h2></Reveal>
          <Reveal delay={240}><p className="lede">An open, opinionated stack — from raw imagery to live decision surface.</p></Reveal>
        </div>
        <div className="tech-grid">
          {TECH.map((t, i) => (
            <Reveal key={i} className="tech-cell" delay={(i % 6) * 60}>
              <div>
                <svg className="glyph" viewBox="0 0 32 32" fill="none">{t.g}</svg>
                {t.n}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   TESTIMONIALS
   ============================================================ */
const TESTIMONIALS = [
  { q: "They didn't sell us a dashboard, they sold us a way of thinking about our coastline. Six months on, every relocation case starts in their atlas.", n: "Dr. Anjali Mahapatra", r: "Director · OSDMA", av: "linear-gradient(135deg, var(--accent), var(--accent-2))" },
  { q: "Best geospatial team we've worked with. They speak ag, they speak ML, and they ship.", n: "Vikram Reddy", r: "VP Data · AgriCore", av: "linear-gradient(135deg, var(--accent-2), var(--accent))" },
  { q: "From the first workshop they were asking the questions our planners had been avoiding for a decade.", n: "Priya Iyer", r: "Chief Urban Designer · BMRDA", av: "linear-gradient(135deg, #ffb858, var(--accent))" },
];

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials" data-screen-label="09 Voices">
      <div className="wrap">
        <div className="section-head">
          <Reveal><Eyebrow>G — Voices</Eyebrow></Reveal>
          <Reveal delay={120}><h2 className="display h2">Trusted by the<br />people on the ground.</h2></Reveal>
        </div>
        <div className="test-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} className="test" direction="scale" delay={i * 120}>
              <p className="q">{t.q}</p>
              <div className="who">
                <div className="av" style={{ background: t.av }} />
                <div>
                  <div className="n">{t.n}</div>
                  <div className="r">{t.r}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   BLOG
   ============================================================ */
const POSTS = [
  { cat: "GIS · Method", h: "Why we stopped treating raster and vector as separate worlds.", d: "May 2026", r: "6 min read", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=80" },
  { cat: "AI · Research", h: "Foundation models for earth observation: what's actually working.", d: "Apr 2026", r: "11 min read", img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=900&q=80" },
  { cat: "Field · Notes", h: "What a paddy field taught us about model uncertainty.", d: "Mar 2026", r: "8 min read", img: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900&q=80" },
];

function Blog() {
  return (
    <section className="blog" id="blog" data-screen-label="10 Field Notes">
      <div className="wrap">
        <div className="section-head" style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "end", gap: 32, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Reveal><Eyebrow>H — Field notes</Eyebrow></Reveal>
            <Reveal delay={120}><h2 className="display h2">From the field.</h2></Reveal>
          </div>
          <Reveal delay={240}><BtnGhost href="#">All Articles →</BtnGhost></Reveal>
        </div>
        <div className="blog-grid">
          {POSTS.map((p, i) => (
            <Reveal key={i} as="article" className="post" delay={i * 120}>
              <div className="img" style={{ backgroundImage: `url('${p.img}')` }} />
              <div className="cat">{p.cat}</div>
              <h4>{p.h}</h4>
              <div className="meta-row"><span>{p.d}</span><span>{p.r}</span></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CTA
   ============================================================ */
function CTA() {
  return (
    <section className="cta" id="contact" data-screen-label="11 Contact">
      <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
        <Reveal>
          <span className="eyebrow" style={{ display: "inline-flex" }}>I — Let's begin</span>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="display" style={{ marginTop: 28 }}>
            <SplitText text="Map the future" /><br />
            <SplitText text="with us." delay={400} accentWord="us." />
          </h2>
        </Reveal>
        <Reveal delay={500}>
          <p className="sub">A 30-minute call. We'll look at your terrain, your data and your decisions — and tell you whether there's a map worth making.</p>
        </Reveal>
        <Reveal delay={700} className="cta-row">
          <BtnPrimary href="mailto:hello@nexiraspatial.com">hello@nexiraspatial.com</BtnPrimary>
          <BtnGhost href="#">Book a 30-min call</BtnGhost>
        </Reveal>
      </div>
    </section>
  );
}



export { Cases, Tech, Testimonials, Blog, CTA };
