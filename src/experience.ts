// @ts-nocheck — Regie-Datei: ruft die untypisierten fx-Bausteine (JS) mit ihren dokumentierten Optionen auf.
// Regie: verbindet die Szenen. Reihenfolge = Reihenfolge auf der Seite.
import { tier } from './fx/quality.js';
import { gsap, ScrollTrigger, initSmoothScroll } from './fx/core.js';
import { createShaderBackdrop } from './fx/shader-backdrop.js';
import { createParticleMorph } from './fx/particle-morph.js';
import { createImageSequence } from './fx/image-sequence.js';
import { revealText, scrubHighlight, scrollMarquee, countUp } from './fx/text.js';
import { horizontalScroll, revealImages, colorShift, parallax } from './fx/scenes.js';
import { initCursor } from './fx/cursor.js';
import { runPreloader } from './fx/preloader.js';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);

let started = false;

export async function initExperience() {
  if (started) return () => {};
  started = true;

  initSmoothScroll();
  initCursor();

  // 1 · Hero: Seide in Puder und Elfenbein
  createShaderBackdrop($('.hero__bg'), {
    look: 'silk',
    colors: ['#e2cdc1', '#ebddd3', '#f2e8df', '#f8f3ec'],
    intensity: 0.25,
    speed: 0.5,
    grain: 0.05,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top' },
  });
  if (tier !== 'low') {
    gsap.to('.hero__title', {
      yPercent: 28, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  // 3 · Hikâye: die Tasche füllt sich, Bild für Bild
  const small = matchMedia('(max-width: 760px)').matches || tier !== 'high';
  const frames = small ? 120 : 179;
  const dir = small ? 'm' : 'd';
  const seqEl = $('.story__seq')!;
  createImageSequence(seqEl, {
    frames,
    src: (i: number) => `./seq/${dir}/${String(i).padStart(3, '0')}.webp`,
    fit: 'cover',
    poster: Math.round(frames * 0.84),
    scrollTrigger: { trigger: '.story', start: 'top top', end: 'bottom bottom', scrub: 0.4 },
  });
  // Kapitel: Grenzen passend zum Video (leere Tasche → Blüten → Rosen → Zweige → Schleife)
  const bounds = [0, 0.1, 0.46, 0.6, 0.74];
  const steps = gsap.utils.toArray<HTMLElement>('.story__steps li');
  const num = $('.story__num')!;
  const bar = $('.story__bar i')!;
  if (tier !== 'low') {
    let current = -1;
    const show = (i: number) => {
      if (i === current) return;
      const dirn = i > current ? 1 : -1;
      current = i;
      steps.forEach((li, k) =>
        gsap.to(li, { autoAlpha: k === i ? 1 : 0, yPercent: k === i ? 0 : (k < i ? -60 : 60) * dirn, duration: 0.7, overwrite: true }),
      );
      gsap.fromTo(num, { yPercent: 60 * dirn, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, overwrite: true });
      num.textContent = String(i + 1).padStart(2, '0');
    };
    show(0);
    ScrollTrigger.create({
      trigger: '.story', start: 'top top', end: 'bottom bottom',
      onUpdate: (s) => {
        let i = 0;
        bounds.forEach((b, k) => s.progress >= b && (i = k));
        show(i);
        bar.style.transform = `scaleX(${s.progress.toFixed(4)})`;
      },
    });
  }

  // 4 · Koleksiyon: horizontal auf Desktop, wischbar auf Touch
  if (tier === 'high') horizontalScroll('.work', '.work__track');

  // Texte, Bilder, Laufband, Zahlen
  scrollMarquee('.marquee', { speed: 45 });
  scrubHighlight('.manifest__text');
  revealText('[data-reveal]');
  revealImages('[data-img-reveal]');
  parallax('[data-speed]');
  countUp('[data-count]');
  colorShift('[data-theme-bg]');

  // 7 · Finale: Blütenstaub → Name → Ring
  await document.fonts.load('400 200px "Instrument Serif"').catch(() => {});
  const particlesReady = createParticleMorph($('.finale__particles'), {
    shapes: [
      { type: 'scatter' },
      { type: 'text', value: 'Edora', font: '400 300px "Instrument Serif"', fit: 0.62 },
      { type: 'ring' },
    ],
    colors: ['#f4ede4', '#c98f82'],
    scrollTrigger: { trigger: '.finale', start: 'top top', end: 'bottom bottom', scrub: 1 },
  }).catch(() => null);

  if (tier !== 'low') {
    const caps = gsap.utils.toArray<HTMLElement>('.finale__caps li');
    let ci = -1;
    ScrollTrigger.create({
      trigger: '.finale', start: 'top top', end: 'bottom bottom',
      onUpdate: (st) => {
        const i = Math.min(caps.length - 1, Math.floor(st.progress * caps.length * 0.999));
        if (i === ci) return;
        ci = i;
        caps.forEach((c, k) => gsap.to(c, { autoAlpha: k === i ? 1 : 0, yPercent: k === i ? 0 : k < i ? -50 : 50, duration: 0.7, overwrite: true }));
      },
    });
  }

  // Auftritt: Preloader → Hero-Buchstaben
  await runPreloader({ word: 'EdoraDesign — Giresun', wait: [particlesReady, document.fonts.ready], bg: '#f4ede4', color: '#1d1512' });
  revealText('.hero__title', { by: 'chars', immediate: true, stagger: 0.07 });
  revealText('.hero__lead, .hero__note', { immediate: true, delay: 0.5 });
  document.documentElement.classList.add('is-in');
  ScrollTrigger.refresh();

  // Hash-Ziel nach dem Aufbau anspringen
  const id = location.hash.slice(1);
  if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60);

  return () => {};
}
