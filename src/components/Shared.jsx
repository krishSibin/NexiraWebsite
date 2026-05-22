import React from 'react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/* ============================================================
   NEXIRA — shared UI components
   ============================================================ */

function Eyebrow({ children, className = "", style }) {
  return <span className={`eyebrow ${className}`} style={style}>{children}</span>;
}

function BtnPrimary({ children, href = "#", as: Tag = "a", ...rest }) {
  return (
    <Tag href={href} className="btn-primary" {...rest}>
      {children}
      <svg viewBox="0 0 16 16" fill="none">
        <path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Tag>
  );
}
function BtnGhost({ children, href = "#", as: Tag = "a", ...rest }) {
  return <Tag href={href} className="btn-ghost" {...rest}>{children}</Tag>;
}

/* ---------- NAV ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const check = () => {
      const heroWrap = document.querySelector('.hero-wrap');
      const threshold = heroWrap
        ? heroWrap.offsetTop + heroWrap.offsetHeight - 60
        : window.innerHeight;
      setScrolled(window.scrollY > threshold);
    };
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    check();
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  const smoothScroll = (e, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <motion.nav
      className={`nav${scrolled ? ' is-scrolled' : ''}`}
      initial={{ opacity: 0, y: -16 }}
      animate={{
        opacity: 1,
        y: 0,
        maxWidth: scrolled ? '820px' : '1160px',
        backgroundColor: scrolled ? 'rgba(11,15,26,0.75)' : 'rgba(11,15,26,0)',
        backdropFilter:  scrolled ? 'blur(20px) saturate(180%)' : 'blur(0px) saturate(100%)',
        borderColor:     scrolled ? 'rgba(229,231,235,0.14)' : 'rgba(229,231,235,0)',
        boxShadow:       scrolled ? '0 8px 32px -8px rgba(0,0,0,0.5)' : '0 0px 0px 0px rgba(0,0,0,0)',
      }}
      transition={{ type: 'spring', stiffness: 50, damping: 18, mass: 0.9 }}
      style={{ x: '-50%' }}
    >
      <a className="brand" href="#top" onClick={(e) => smoothScroll(e, 'top')}>
        <div className="wm">NEXIRA<small>SPATIAL</small></div>
      </a>
      <div className="nav-links">
        {['services', 'process', 'cases', 'industries', 'contact'].map(id => (
          <a key={id} href={`#${id}`} onClick={(e) => smoothScroll(e, id)}>
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </a>
        ))}
      </div>
      <a className="nav-cta" href="#contact" onClick={(e) => smoothScroll(e, 'contact')}>
        Connect Now
      </a>
    </motion.nav>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer>
      <div className="foot-top">
        <div className="foot-brand">
          <div className="wm">NEXIRA<small>SPATIAL · EST 2024</small></div>
          <p>Mapping the future with intelligent geospatial solutions. GIS · IT · AI — built for the people who decide where things go.</p>
        </div>
        <div>
          <h6>Practice</h6>
          <ul>
            <li><a href="#services">GIS</a></li>
            <li><a href="#services">IT</a></li>
            <li><a href="#services">AI</a></li>
            <li><a href="#process">Process</a></li>
          </ul>
        </div>
        <div>
          <h6>Company</h6>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#cases">Work</a></li>
            <li><a href="#blog">Field notes</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>
        <div>
          <h6>Contact</h6>
          <ul>
            <li>hello@nexiraspatial.com</li>
            <li>+91 80 0000 0000</li>
            <li>Bengaluru · IN</li>
            <li>Delhi · IN</li>
          </ul>
        </div>
      </div>
      <div className="foot-bottom">
        <div className="made"><span className="dot"></span>All systems · operational</div>
        <div>© 2026 Nexira Spatial · All rights reserved</div>
      </div>
    </footer>
  );
}



export { Eyebrow, BtnPrimary, BtnGhost, Nav, Footer };
