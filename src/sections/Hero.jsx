import { useRef, useEffect } from 'react';
import { useScrollProgress, Reveal, SplitText, CountUp } from '../hooks';
import { BtnPrimary, BtnGhost, Eyebrow } from '../components/Shared.jsx';

/* ============================================================
   NEXIRA — Hero
   ============================================================ */

/* ── Geographic grid canvas ── */
function HeroBg() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, dpr = 1, t = 0, raf;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.offsetWidth; H = canvas.offsetHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    /* India-centric region bounds */
    const B = { latMin: 4, latMax: 38, lngMin: 62, lngMax: 100 };
    const proj = (lat, lng) => ({
      x: (lng - B.lngMin) / (B.lngMax - B.lngMin) * W,
      y: (1 - (lat - B.latMin) / (B.latMax - B.latMin)) * H,
    });

    const cities = [
      { label: 'DELHI',     lat: 28.61, lng: 77.21 },
      { label: 'MUMBAI',    lat: 19.07, lng: 72.88 },
      { label: 'BENGALURU', lat: 12.97, lng: 77.59 },
      { label: 'KOLKATA',   lat: 22.57, lng: 88.36 },
      { label: 'CHENNAI',   lat: 13.08, lng: 80.27 },
      { label: 'HYDERABAD', lat: 17.38, lng: 78.47 },
    ];

    const arcs = [[0,1],[0,3],[1,2],[2,4],[4,5],[1,5],[3,5]];

    /* arc progress offsets so they animate at different rates */
    const arcPhase = arcs.map(() => Math.random() * Math.PI * 2);

    const render = () => {
      t += 0.0022;
      ctx.clearRect(0, 0, W, H);

      /* lat lines */
      for (let lat = 5; lat <= 37; lat += 4) {
        const { y } = proj(lat, B.lngMin);
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y);
        ctx.strokeStyle = 'rgba(46,232,180,0.055)';
        ctx.lineWidth = 0.6; ctx.setLineDash([]); ctx.stroke();
      }

      /* lng lines */
      for (let lng = 63; lng <= 99; lng += 4) {
        const { x } = proj(B.latMin, lng);
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H);
        ctx.strokeStyle = 'rgba(46,232,180,0.055)';
        ctx.lineWidth = 0.6; ctx.stroke();
      }

      /* animated arcs */
      arcs.forEach(([a, b], i) => {
        const p1 = proj(cities[a].lat, cities[a].lng);
        const p2 = proj(cities[b].lat, cities[b].lng);
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2 - Math.hypot(p2.x - p1.x, p2.y - p1.y) * 0.22;

        /* draw partial arc based on animated progress */
        const progress = (Math.sin(t * 1.1 + arcPhase[i]) * 0.5 + 0.5);
        const alpha = 0.08 + 0.09 * progress;

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.quadraticCurveTo(mx, my, p2.x, p2.y);
        ctx.strokeStyle = `rgba(46,232,180,${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.setLineDash([4, 7]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      /* city nodes */
      cities.forEach((city, i) => {
        const { x, y } = proj(city.lat, city.lng);
        const pulse = Math.sin(t * 1.6 + i * 1.1) * 0.5 + 0.5;

        /* outer ring */
        ctx.beginPath();
        ctx.arc(x, y, 7 + pulse * 11, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(46,232,180,${(0.18 * (1 - pulse)).toFixed(3)})`;
        ctx.lineWidth = 0.6; ctx.stroke();

        /* mid ring */
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(46,232,180,0.3)';
        ctx.lineWidth = 0.7; ctx.stroke();

        /* core */
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(46,232,180,${0.6 + pulse * 0.4})`;
        ctx.fill();

        /* label */
        ctx.font = `500 9px "Space Grotesk", sans-serif`;
        ctx.fillStyle = 'rgba(46,232,180,0.45)';
        ctx.letterSpacing = '0.12em';
        ctx.fillText(city.label, x + 9, y + 4);
      });

      /* horizontal scan line */
      const sy = (t * 38) % H;
      const sg = ctx.createLinearGradient(0, sy - 24, 0, sy + 24);
      sg.addColorStop(0,   'transparent');
      sg.addColorStop(0.5, 'rgba(46,232,180,0.035)');
      sg.addColorStop(1,   'transparent');
      ctx.fillStyle = sg; ctx.fillRect(0, sy - 24, W, 48);

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={ref} className="hero-canvas" />;
}

/* ── Hero ── */
function Hero() {
  const ticker = [
    "GIS / Spatial Analytics", "Remote Sensing", "Computer Vision",
    "AI Pipelines", "3D Geomatics", "Urban Twin", "Cloud Native", "Crop & Yield",
  ];

  return (
    <div className="hero-wrap">
      <header id="top" className="hero" data-screen-label="01 Hero">
        <HeroBg />

        {/* radial right-side accent */}
        <div className="hero-glow-right" />

        <div className="hero-content">

          {/* left column — editorial text */}
          <div className="hero-left">
            <Reveal>
              <Eyebrow>Nexira Spatial · GIS · IT · AI</Eyebrow>
            </Reveal>

            <h1 className="hero-headline">
              <span className="hl-line">
                <SplitText text="Mapping the" mode="words" />
              </span>
              <span className="hl-line hl-accent">
                <SplitText text="future of" mode="words" delay={180} />
              </span>
              <span className="hl-line">
                <SplitText text="place." mode="words" delay={340} />
              </span>
            </h1>

            <Reveal delay={600}>
              <p className="hero-lede">
                Geospatial intelligence for governments, enterprises and communities —
                turning location data into decisions.
              </p>
            </Reveal>

            <Reveal delay={800} className="hero-cta-row">
              <BtnPrimary href="#contact">Start a Project</BtnPrimary>
              <BtnGhost href="#cases">View Our Work</BtnGhost>
            </Reveal>

            <Reveal delay={1000} className="hero-stats">
              <div className="hero-stat">
                <span className="sn"><CountUp to={120} suffix="+" /></span>
                <span className="sl">Projects</span>
              </div>
              <span className="s-div" />
              <div className="hero-stat">
                <span className="sn"><CountUp to={15} suffix="+" /></span>
                <span className="sl">Countries</span>
              </div>
              <span className="s-div" />
              <div className="hero-stat">
                <span className="sn"><CountUp to={99.9} decimals={1} suffix="%" /></span>
                <span className="sl">Uptime</span>
              </div>
              <span className="s-div" />
              <div className="hero-stat">
                <span className="sn"><CountUp to={18} suffix="+" /></span>
                <span className="sl">AI Models</span>
              </div>
            </Reveal>
          </div>

          {/* right column — coordinate data panel */}
          <Reveal direction="right" delay={600} className="hero-right">
            <div className="hero-data-panel">
              <div className="hdp-label">ACTIVE NODES</div>
              {[
                { city: 'DELHI',     coord: '28.61°N · 77.21°E', status: 'LIVE' },
                { city: 'BENGALURU', coord: '12.97°N · 77.59°E', status: 'LIVE' },
                { city: 'MUMBAI',    coord: '19.07°N · 72.88°E', status: 'SYNC' },
                { city: 'KOLKATA',   coord: '22.57°N · 88.36°E', status: 'LIVE' },
              ].map(({ city, coord, status }) => (
                <div key={city} className="hdp-row">
                  <span className={`hdp-dot${status === 'LIVE' ? ' hdp-dot--live' : ''}`} />
                  <div className="hdp-info">
                    <span className="hdp-city">{city}</span>
                    <span className="hdp-coord">{coord}</span>
                  </div>
                  <span className="hdp-status">{status}</span>
                </div>
              ))}
              <div className="hdp-footer">
                <span>ATLAS v6.2</span>
                <span>IN-CENTRAL</span>
              </div>
            </div>
          </Reveal>

        </div>

        {/* status strip */}
        <Reveal delay={1200} className="hero-status">
          <span className="dot" />
          <span>All systems operational</span>
          <span className="hs-sep">·</span>
          <span>Sat-link · Stable</span>
          <span className="hs-sep">·</span>
          <span>System v6.2</span>
        </Reveal>

        {/* ticker */}
        <div className="ticker">
          <div className="ticker-track">
            {[...ticker, ...ticker].map((item, i) => <span key={i}>{item}</span>)}
          </div>
        </div>
      </header>
    </div>
  );
}

/* ============================================================
   ABOUT
   ============================================================ */
function About() {
  const [ref, p] = useScrollProgress();
  const sentence = "We turn the planet into a decision surface — where every place, parcel and pixel is observed, modelled and acted upon.";
  const words = sentence.split(/\s+/);
  const accentSet = new Set(["decision", "surface"]);
  const litCount = Math.floor(p * (words.length + 1));

  return (
    <section className="about" id="about" data-screen-label="02 About">
      <div className="about-track" ref={ref}>
        <div className="about-sticky">
          <div style={{ maxWidth: 1100, padding: "0 var(--gutter)", textAlign: "center", display: "flex", flexDirection: "column", gap: 32, alignItems: "center" }}>
            <div className="eyebrow">A — Mission</div>
            <h2 className="about-words">
              {words.map((w, i) => (
                <span key={i} className={`word${i < litCount ? " lit" : ""}${accentSet.has(w) && i < litCount ? " accent" : ""}`}>{w}</span>
              ))}
            </h2>
            <div className="about-progress" style={{ "--p": `${p * 100}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

export { Hero, About };
