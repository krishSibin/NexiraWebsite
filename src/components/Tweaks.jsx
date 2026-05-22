import React from 'react';
import { useState, useEffect, useCallback } from 'react';

/* ============================================================
   NEXIRA — Tweaks panel (React)
   ============================================================ */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "default",
  "theme": "dark",
  "hero": "split",
  "intensity": 1
}/*EDITMODE-END*/;

function useTweaks() {
  const [tweaks, setTweaks] = useState(() => ({ ...TWEAK_DEFAULTS }));
  const [open, setOpen] = useState(false);

  // apply CSS vars + html attrs when tweaks change
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-palette", tweaks.palette);
    root.setAttribute("data-theme", tweaks.theme);
    root.style.setProperty("--anim-intensity", tweaks.intensity);
  }, [tweaks]);

  const set = useCallback((patch) => {
    setTweaks(t => {
      const next = { ...t, ...patch };
      try { window.parent.postMessage({ type: "__edit_mode_set_keys", edits: patch }, "*"); } catch (e) { }
      return next;
    });
  }, []);

  // edit-mode protocol
  useEffect(() => {
    const handler = (e) => {
      const d = e.data || {};
      if (d.type === "__activate_edit_mode") setOpen(true);
      else if (d.type === "__deactivate_edit_mode") setOpen(false);
    };
    window.addEventListener("message", handler);
    // announce after listener is attached
    try { window.parent.postMessage({ type: "__edit_mode_available" }, "*"); } catch (e) { }
    return () => window.removeEventListener("message", handler);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try { window.parent.postMessage({ type: "__edit_mode_dismissed" }, "*"); } catch (e) { }
  }, []);

  return { tweaks, set, open, close };
}

function Seg({ value, onChange, options }) {
  return (
    <div className="seg">
      {options.map(o => (
        <button key={o.v} className={value === o.v ? "on" : ""} onClick={() => onChange(o.v)}>{o.l}</button>
      ))}
    </div>
  );
}

function Swatches({ value, onChange, options }) {
  return (
    <div className="swatches">
      {options.map(o => (
        <button
          key={o.v}
          className={`sw ${value === o.v ? "on" : ""}`}
          onClick={() => onChange(o.v)}
          title={o.title}
          style={{ background: o.bg }}
        />
      ))}
    </div>
  );
}

function TweaksPanel({ tweaks, set, open, close }) {
  return (
    <div className={`tweaks ${open ? "show" : ""}`}>
      <header>
        <h6>Tweaks</h6>
        <button onClick={close} aria-label="Close">✕</button>
      </header>

      <div className="row">
        <div className="l">Palette</div>
        <Swatches
          value={tweaks.palette}
          onChange={(v) => set({ palette: v })}
          options={[
            { v: "default", title: "Mint × Blue", bg: "linear-gradient(135deg,#2ee8b4 50%,#4d7cff 50%)" },
            { v: "cyber", title: "Cyber neon", bg: "linear-gradient(135deg,#00ffe0 50%,#ff2ec4 50%)" },
            { v: "solar", title: "Solar", bg: "linear-gradient(135deg,#ffd166 50%,#c45cff 50%)" },
            { v: "terra", title: "Terra", bg: "linear-gradient(135deg,#c8ff4b 50%,#57e2c4 50%)" },
          ]}
        />
      </div>

      <div className="row">
        <div className="l">Theme</div>
        <Seg
          value={tweaks.theme}
          onChange={(v) => set({ theme: v })}
          options={[{ v: "dark", l: "Dark" }, { v: "light", l: "Light" }]}
        />
      </div>

      <div className="row">
        <div className="l">Hero variation</div>
        <Seg
          value={tweaks.hero}
          onChange={(v) => set({ hero: v })}
          options={[{ v: "split", l: "Satellite" }, { v: "globe", l: "Globe" }]}
        />
      </div>

      <div className="row">
        <div className="l">Animation intensity</div>
        <input
          type="range" min="0" max="2" step="0.1"
          value={tweaks.intensity}
          onChange={(e) => set({ intensity: parseFloat(e.target.value) })}
        />
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", letterSpacing: "0.1em" }}>
          <span>SUBTLE</span><span>{Number(tweaks.intensity).toFixed(1)}×</span><span>DRAMATIC</span>
        </div>
      </div>
    </div>
  );
}



export { useTweaks, TweaksPanel };
