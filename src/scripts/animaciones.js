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

// ---- Flores de datos ----
const flores = new Map();
document.querySelectorAll('[data-flor]').forEach((canvas) => flores.set(canvas, { flor: crearFlor(canvas), visible: false }));

if (quieto) {
  flores.forEach(({ flor }) => { flor.quieta = true; flor.dibujar(0, true); });
} else {
  // Solo se dibujan las flores que están en pantalla.
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(({ target, isIntersecting }) => { flores.get(target).visible = isIntersecting; });
  }, { rootMargin: '-40px' });
  flores.forEach((_, canvas) => observador.observe(canvas));
  gsap.ticker.add((segundos) => flores.forEach(({ flor, visible }) => { if (visible) flor.dibujar(segundos); }));
}

// ---- Pasos del proceso: cada uno les da otra forma a los mismos puntos ----
const lienzo = document.querySelector('#flor-proceso');
const principal = flores.get(lienzo)?.flor;
const lectura = document.querySelector('[data-lectura]');
const textoFlor = lectura?.textContent;
const pasos = [...document.querySelectorAll('[data-paso]')];
const EXPLORAR = 2, COMUNICAR = 4; // los pasos que muestran cifras por mes

function textoDelPaso() {
  if (principal.paso === COMUNICAR) return textoFlor;
  if (principal.paso === EXPLORAR) return lectura.dataset.barras;
  return pasos[principal.paso].querySelector('p').textContent;
}

pasos.forEach((paso, i) => {
  paso.querySelector('button').addEventListener('click', () => {
    pasos.forEach((p, n) => {
      p.classList.toggle('activo', n === i);
      p.querySelector('button').setAttribute('aria-pressed', n === i);
    });
    principal.ir(i);
    lectura.textContent = textoDelPaso();
    if (innerWidth <= 760) lienzo.scrollIntoView({ block: 'nearest' }); // en el celular la flor va debajo
    if (quieto) principal.dibujar(0, true);
  });
});

// Al señalar o tocar un pétalo se lee su mes.
function leerMes(e) {
  const caja = lienzo.getBoundingClientRect();
  const mes = e.type === 'pointerleave' ? -1 : principal.mesEn(e.clientX - caja.left, e.clientY - caja.top);
  if (mes === principal.activo) return;
  principal.activo = mes;
  lectura.textContent = mes === -1 ? textoDelPaso() : document.querySelectorAll('[data-mes]')[mes].dataset.mes;
  if (quieto) principal.dibujar(0, true);
}
if (lienzo) ['pointermove', 'pointerdown', 'pointerleave'].forEach((tipo) => lienzo.addEventListener(tipo, leerMes));
