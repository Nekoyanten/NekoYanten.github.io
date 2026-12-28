import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- Entrada: letras, foto y textos, una sola vez al cargar ----
if (!quieto) {
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .fromTo('[data-titulo] path', { opacity: 0, yPercent: 12 }, { opacity: 1, yPercent: 0, duration: 1.1, stagger: 0.07 })
    .fromTo('[data-foto] img', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.1 }, 0.35)
    .to('.luz', { opacity: 1, duration: 0.8 }, 1.4) // cuando la foto ya está en su lugar
    .to('.portada div[data-entrada]', { opacity: 1, duration: 0.7 }, 0.8);

  // Profundidad: al bajar, el título se retrasa respecto a la foto.
  gsap.to('[data-titulo]', { y: 120, ease: 'none', scrollTrigger: { trigger: '.portada', start: 'top top', end: 'bottom top', scrub: true } });
}

// ---- Luz que sigue al cursor (solo con mouse) ----
const cursor = document.querySelector('[data-cursor]');
if (!quieto && matchMedia('(hover: hover)').matches) {
  const moverX = gsap.quickTo(cursor, 'x', { duration: 0.8, ease: 'power3' });
  const moverY = gsap.quickTo(cursor, 'y', { duration: 0.8, ease: 'power3' });
  addEventListener('pointermove', (e) => { cursor.style.opacity = 1; moverX(e.clientX); moverY(e.clientY); });
}

// ---- Portada con profundidad: letras y foto se mueven distinto con el mouse ----
if (!quieto && matchMedia('(hover: hover)').matches) {
  const letras = gsap.quickTo('[data-titulo]', 'x', { duration: 1.2, ease: 'power3' });
  const foto = gsap.quickTo('[data-foto]', 'x', { duration: 1.2, ease: 'power3' });
  addEventListener('pointermove', (e) => {
    if (scrollY > innerHeight) return;
    const x = e.clientX / innerWidth - 0.5;
    letras(x * -22);
    foto(x * 16);
  });
}

// ---- Los bloques aparecen al llegar a ellos ----
if (!quieto) {
  ScrollTrigger.batch('[data-aparece]', {
    start: 'top 90%',
    once: true,
    onEnter: (bloques) => gsap.fromTo(bloques, { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, clearProps: 'transform' }),
  });
}
