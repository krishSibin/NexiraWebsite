import React from 'react';
import { Fragment } from 'react';
import { Nav, Footer } from './components/Shared.jsx';
import { useTweaks, TweaksPanel } from './components/Tweaks.jsx';
import { Preloader } from './components/Preloader.jsx';
import { Hero, About } from './sections/Hero.jsx';
import { Services, Stats, Process, Industries } from './sections/Services.jsx';
import { Cases, Tech, Testimonials, Blog, CTA } from './sections/Cases.jsx';

/* ============================================================
   NEXIRA — App root
   ============================================================ */

function App() {
  const { tweaks, set, open, close } = useTweaks();
  return (
    <Fragment>
      <Preloader />
      <Nav />
      <Hero />
      <About />
      <Services />
      <Stats />
      <Process />
      <Industries />
      <Cases />
      <Tech />
      <Testimonials />
      <Blog />
      <CTA />
      <Footer />
      <TweaksPanel tweaks={tweaks} set={set} open={open} close={close} />
    </Fragment>
  );
}

export default App;
