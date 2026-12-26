import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { crearFlor } from './flor.js';

gsap.registerPlugin(ScrollTrigger);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- Entrada: letras, foto y textos, una sola vez al cargar ----
if (!quieto) {
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .fromTo('[data-titulo] path', { opacity: 0, yPercent: 12 }, { opacity: 1, yPercent: 0, duration: 1.1, stagger: 0.07 })
    .fromTo('[data-foto] img', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.1 }, 0.35)
    .to('.portada div[data-entrada]', { opacity: 1, duration: 0.7 }, 0.8);

  // Profundidad: al bajar, el título se retrasa respecto a la foto.
  gsap.to('[data-titulo]', { y: 90, ease: 'none', scrollTrigger: { trigger: '.portada', start: 'top top', end: 'bottom top', scrub: true } });
}

// ---- Luz que sigue al cursor (solo con mouse) ----
const cursor = document.querySelector('[data-cursor]');
if (!quieto && matchMedia('(hover: hover)').matches) {
  const moverX = gsap.quickTo(cursor, 'x', { duration: 0.8, ease: 'power3' });
  const moverY = gsap.quickTo(cursor, 'y', { duration: 0.8, ease: 'power3' });
  addEventListener('pointermove', (e) => { cursor.style.opacity = 1; moverX(e.clientX); moverY(e.clientY); });
}

// ---- Flores ----
const flores = new Map();
document.querySelectorAll('[data-flor]').forEach((canvas) => flores.set(canvas, { flor: crearFlor(canvas), visible: false, vista: false }));

if (quieto) {
  flores.forEach(({ flor }) => { flor.orden = 1; flor.dibujar(0, true); });
} else {
  // Solo se dibujan las flores que están en pantalla.
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(({ target, isIntersecting }) => {
      const dato = flores.get(target);
      dato.visible = isIntersecting;
      if (isIntersecting && !dato.vista) {
        dato.vista = true;
        gsap.to(dato.flor, { orden: 1, duration: 3.2, ease: 'power1.inOut', delay: 0.3 });
      }
    });
  }, { rootMargin: '-40px' });
  flores.forEach((_, canvas) => observador.observe(canvas));
  gsap.ticker.add((segundos) => flores.forEach(({ flor, visible }) => { if (visible) flor.dibujar(segundos); }));
}

// ---- Pasos del proceso: cada uno ilumina su pétalo ----
const principal = flores.get(document.querySelector('#flor-proceso'))?.flor;
const pasos = [...document.querySelectorAll('[data-paso]')];
let elegido = -1;

function iluminar(i) {
  principal.activo = i;
  pasos.forEach((paso, n) => paso.classList.toggle('activo', n === i));
  if (quieto) principal.dibujar(0, true);
}

pasos.forEach((paso, i) => {
  const boton = paso.querySelector('button');
  paso.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') iluminar(i); });
  paso.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') iluminar(elegido); });
  boton.addEventListener('focus', () => { if (boton.matches(':focus-visible')) iluminar(i); });
  boton.addEventListener('blur', () => iluminar(elegido));
  boton.addEventListener('click', () => {
    elegido = elegido === i ? -1 : i;
    pasos.forEach((p, n) => p.querySelector('button').setAttribute('aria-pressed', n === elegido));
    iluminar(elegido);
  });
});
