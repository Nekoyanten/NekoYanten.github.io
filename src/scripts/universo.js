// Sistema solar en 3D. Los planetas son los proyectos y las luces del cinturón, las habilidades.
// Las superficies se calculan en la tarjeta gráfica (ver planeta.js); los nombres son botones HTML
// que siguen a cada cuerpo, así se pueden leer, tocar y recorrer con el teclado.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, DoubleSide, LineLoop, LineSegments, LineBasicMaterial,
  Mesh, PerspectiveCamera, Points, PointsMaterial, RingGeometry, Scene, ShaderMaterial, SphereGeometry, Sprite, SpriteMaterial, Vector3, WebGLRenderer,
} from 'three';
import { materialPlaneta, materialSol, materialHalo, materialAnillo, materialOrbita } from './planeta.js';

const VUELTA = Math.PI * 2;
const RADIO_SOL = 3;
// Un mundo distinto para cada proyecto: superficie (ver planeta.js) y sus tres colores.
const MUNDOS = [
  { tipo: 0, colores: ['#5a34ac', '#a678ff', '#f6ecff'], luz: '#a678ff', anillo: true },
  { tipo: 1, colores: ['#0c0714', '#2a1740', '#ff4fd0'], luz: '#d44bff' },
  { tipo: 2, colores: ['#05040c', '#1a1236', '#9b5cff'], luz: '#8a4dff' },
  { tipo: 3, colores: ['#101c52', '#6a55b8', '#ffc37a'], luz: '#6f8cff' },
  { tipo: 4, colores: ['#2b2036', '#8a6f9c', '#dcc6e6'], luz: '#b79ad0' },
  { tipo: 5, colores: ['#3454b0', '#9db9ff', '#ffffff'], luz: '#9db9ff' },
  { tipo: 6, colores: ['#060a1c', '#16264f', '#5fd0ff'], luz: '#4f9dff' },
  { tipo: 7, colores: ['#150d2b', '#3a2566', '#ffb84d'], luz: '#e0a33e' },
  { tipo: 8, colores: ['#0b1c1b', '#1f4a3c', '#c8ea7c'], luz: '#8fd08a' },
];

export function crearUniverso(seccion, { quieto }) {
  const lienzo = seccion.querySelector('canvas');
  const mapa = seccion.querySelector('[data-mapa]');
  const botonesP = [...seccion.querySelectorAll('[data-proyecto]')];
  const botonesH = [...seccion.querySelectorAll('[data-habilidad]')];

  const renderer = new WebGLRenderer({ canvas: lienzo, alpha: true, antialias: true, powerPreference: 'high-performance' });
  const escena = new Scene();
  const camara = new PerspectiveCamera(38, 1, 0.1, 400);
  const esfera = new SphereGeometry(1, 96, 64);

  // ---- Sol ----
  const sol = new Mesh(esfera, materialSol());
  sol.scale.setScalar(RADIO_SOL);
  const brillo = (color, tamano, fuerza) => {
    const c = Object.assign(document.createElement('canvas'), { width: 256, height: 256 });
    const x = c.getContext('2d');
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    [[0, 1], [0.18, 0.5], [0.42, 0.14], [1, 0]].forEach(([p, a]) => g.addColorStop(p, `rgb(255 255 255 / ${a * fuerza})`));
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
    const s = new Sprite(new SpriteMaterial({ map: new CanvasTexture(c), color, blending: AdditiveBlending, depthWrite: false, transparent: true }));
    s.scale.setScalar(tamano);
    return s;
  };
  const corona = brillo('#9a5cff', 24, 0.95);
  escena.add(sol, corona, brillo('#5a2bd6', 58, 0.38));

  // ---- Planetas ----
  // Con más proyectos las órbitas se acercan, para que el sistema siga cabiendo.
  const separacion = Math.min(3.5, 21 / Math.max(1, botonesP.length - 1));
  const planetas = botonesP.map((boton, i) => {
    const cual = Number(boton.dataset.mundo) % MUNDOS.length;
    const mundo = MUNDOS[cual];
    const radio = 1 + 0.2 * Number(boton.dataset.peso);
    const p = {
      boton, radio, orbita: 7.2 + i * separacion, angulo: i * 2.4 + 0.7, velocidad: 0.17 / (1 + i * 0.42), fuerza: 1,
      lugar: new Vector3(), malla: new Mesh(esfera, materialPlaneta(mundo, cual)),
      halo: new Mesh(esfera, materialHalo(mundo.luz)), estela: null, anillo: null,
    };
    p.malla.scale.setScalar(radio);
    p.malla.rotation.z = 0.15 + (i % 3) * 0.16;
    p.halo.scale.setScalar(radio * 1.22);
    const puntos = Float32Array.from({ length: 257 }, (_, k) => (k / 256) * VUELTA);
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(257 * 3), 3));
    g.setAttribute('angulo', new BufferAttribute(puntos, 1));
    p.estela = new LineLoop(g, materialOrbita(mundo.luz));
    p.estela.frustumCulled = false;
    escena.add(p.malla, p.halo, p.estela);
    if (mundo.anillo) {
      p.anillo = new Mesh(new RingGeometry(1.35, 2.25, 128, 1), materialAnillo(mundo.colores));
      p.anillo.material.side = DoubleSide;
      p.anillo.scale.setScalar(radio);
      p.anillo.rotation.set(-1.25, 0.32, 0);
      escena.add(p.anillo);
    }
    return p;
  });

  // ---- Cinturón de habilidades ----
  const radioCinturon = 7.2 + (planetas.length - 1) * separacion + 5.1;
  const habilidades = botonesH.map((boton, i) => ({
    boton, usa: boton.dataset.usa.split(',').filter(Boolean).map(Number),
    angulo: (i / botonesH.length) * VUELTA, mezcla: 0, lugar: new Vector3(), fase: i * 1.7,
  }));
  const azar = (a, b) => a + Math.random() * (b - a);
  const nube = (n, posicion, tamano, color, opacidad) => {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(Array.from({ length: n }, posicion).flat()), 3));
    return new Points(g, new PointsMaterial({ size: tamano, color, transparent: true, opacity: opacidad, blending: AdditiveBlending, depthWrite: false }));
  };
  const polvo = nube(2600, () => {
    const a = azar(0, VUELTA), r = radioCinturon + (Math.random() + Math.random() - 1) * 2.4;
    return [Math.cos(a) * r, azar(-0.45, 0.45), Math.sin(a) * r];
  }, 0.11, '#b99aff', 0.6);
  const estrellas = nube(1500, () => {
    const v = new Vector3(azar(-1, 1), azar(-1, 1), azar(-1, 1)).normalize().multiplyScalar(azar(110, 190));
    return v.toArray();
  }, 0.55, '#cfc2ff', 0.75);
  escena.add(polvo, estrellas);

  // ---- Líneas de luz entre un proyecto y lo que usa ----
  const enlaces = new LineSegments(new BufferGeometry(), new LineBasicMaterial({ color: '#c9a6ff', transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false }));
  enlaces.geometry.setAttribute('position', new BufferAttribute(new Float32Array(botonesH.length * 6), 3));
  enlaces.frustumCulled = false;
  escena.add(enlaces);

  // ---- Estado ----
  const estado = { proyecto: -1, habilidad: -1, pausa: false };
  let ancho = 1, alto = 1, vertical = false, ritmo = 1, desvio = 0, tamanoSol = 1, nitidez = 1, tiempo = 0, listo = false;
  let ex = 1, ez = 1; // las órbitas se estiran a lo largo de la pantalla
  const raton = { x: 0, y: 0 };
  const mira = new Vector3(), meta = new Vector3(), metaMira = new Vector3(), v = new Vector3(), w = new Vector3();

  function medir() {
    ancho = mapa.clientWidth;
    alto = mapa.clientHeight;
    vertical = ancho / alto < 0.95;
    ex = vertical ? 0.5 : 1.18;
    ez = vertical ? 1.12 : 0.86;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, vertical ? 2 : 1.75) * nitidez);
    renderer.setSize(ancho, alto, false);
    camara.aspect = ancho / alto;
    planetas.forEach((p) => {
      const pos = p.estela.geometry.attributes.position;
      for (let k = 0; k <= 256; k++) pos.setXYZ(k, Math.cos((k / 256) * VUELTA) * p.orbita * ex, 0, Math.sin((k / 256) * VUELTA) * p.orbita * ez);
      pos.needsUpdate = true;
    });
    polvo.scale.set(ex, 1, ez);
  }

  const conPanel = () => ancho > 900 && (estado.proyecto !== -1 || estado.habilidad !== -1);

  function encuadre() {
    const p = planetas[estado.proyecto];
    if (p) {
      // De lado y un poco desde el sol, para ver la cara iluminada.
      const alSol = v.copy(p.lugar).multiplyScalar(-1).normalize();
      w.set(-alSol.z, 0, alSol.x);
      meta.copy(p.lugar).addScaledVector(alSol, p.radio * 5.2).addScaledVector(w, p.radio * 6.4).add(v.set(0, p.radio * 3, 0));
      if (vertical) meta.sub(p.lugar).multiplyScalar(1.35).add(p.lugar);
      metaMira.copy(p.lugar);
    } else {
      const lejos = vertical ? Math.max(100, 60 / camara.aspect) : Math.max(84, (ancho <= 900 ? 118 : 144) / camara.aspect);
      const aire = conPanel() ? 1.42 : 1; // con el panel abierto todo cabe a su izquierda
      const elevacion = vertical ? 1.02 : ancho <= 900 ? 0.82 : 0.5;
      meta.set(raton.x * 5, Math.sin(elevacion) * lejos * aire + raton.y * 3, Math.cos(elevacion) * lejos * aire);
      metaMira.set(0, vertical ? 0 : 1.5, 0);
    }
  }

  const pantalla = (lugar) => { v.copy(lugar).project(camara); return { x: (v.x * 0.5 + 0.5) * ancho, y: (-v.y * 0.5 + 0.5) * alto, hondo: v.z }; };
  function medida(lugar, radio) { return (radio * alto) / (2 * Math.tan((camara.fov * Math.PI) / 360) * camara.position.distanceTo(lugar)); }

  function dibujar(paso) {
    const suave = (k) => (quieto || !listo ? 1 : 1 - Math.exp(-paso * k));
    const detenido = estado.pausa || estado.proyecto !== -1;
    ritmo += ((detenido ? 0 : estado.habilidad !== -1 ? 0.12 : 1) - ritmo) * suave(3);
    if (quieto) ritmo = 0;
    if (!estado.pausa && !quieto) tiempo += paso;

    planetas.forEach((p, i) => {
      p.angulo += p.velocidad * ritmo * paso;
      p.lugar.set(Math.cos(p.angulo) * p.orbita * ex, 0, Math.sin(p.angulo) * p.orbita * ez);
      const h = habilidades[estado.habilidad];
      const apagado = h ? !h.usa.includes(i) : estado.proyecto !== -1 && estado.proyecto !== i;
      p.fuerza += ((apagado ? 0.22 : 1) - p.fuerza) * suave(4);
      p.malla.position.copy(p.lugar);
      p.halo.position.copy(p.lugar);
      p.anillo?.position.copy(p.lugar);
      p.malla.rotation.y = tiempo * 0.16 + i;
      const u = p.malla.material.uniforms;
      u.uFuerza.value = p.halo.material.uniforms.uFuerza.value = p.estela.material.uniforms.uFuerza.value = p.fuerza;
      if (p.anillo) p.anillo.material.uniforms.uFuerza.value = p.fuerza;
      u.uTiempo.value = tiempo;
      p.estela.material.uniforms.uAngulo.value = ((p.angulo % VUELTA) + VUELTA) % VUELTA;
    });
    sol.material.uniforms.uTiempo.value = tiempo;
    // De cerca, el sol se encoge para no tapar el planeta ni sus lunas.
    tamanoSol += ((estado.proyecto === -1 ? 1 : 0.3) - tamanoSol) * suave(2.4);
    sol.scale.setScalar(RADIO_SOL * tamanoSol);
    corona.scale.setScalar((24 + Math.sin(tiempo * 0.9) * 1.1) * tamanoSol);
    polvo.rotation.y = -tiempo * 0.012;

    encuadre();
    camara.position.lerp(meta, suave(2.1));
    mira.lerp(metaMira, suave(2.6));
    // Con el panel abierto, el sistema se corre para no quedar debajo.
    desvio += ((conPanel() ? ancho * 0.16 : 0) - desvio) * suave(2.6);
    camara.setViewOffset(ancho, alto, desvio, 0, ancho, alto);
    camara.lookAt(mira);
    camara.updateMatrixWorld();

    // Habilidades: en el cinturón o girando como lunas del proyecto elegido.
    const elegido = planetas[estado.proyecto];
    const lunas = elegido ? habilidades.filter((h) => h.usa.includes(estado.proyecto)) : [];
    habilidades.forEach((h) => {
      const k = lunas.indexOf(h);
      h.mezcla += ((k === -1 ? 0 : 1) - h.mezcla) * suave(2.4);
      const a = h.angulo + tiempo * 0.022;
      h.lugar.set(Math.cos(a) * radioCinturon * ex, Math.sin(tiempo * 0.6 + h.fase) * 0.5, Math.sin(a) * radioCinturon * ez);
      if (k !== -1) {
        const b = (k / lunas.length) * VUELTA + tiempo * 0.22, r = elegido.radio * 2.35;
        w.set(Math.cos(b) * r, Math.sin(b + 0.6) * r * 0.42, Math.sin(b) * r).add(elegido.lugar);
        h.lugar.lerp(w, h.mezcla);
      }
    });

    const linea = enlaces.geometry.attributes.position;
    let n = 0;
    const unir = (a, b) => { linea.setXYZ(n++, a.x, a.y, a.z); linea.setXYZ(n++, b.x, b.y, b.z); };
    if (elegido) lunas.forEach((h) => unir(elegido.lugar, h.lugar));
    else if (estado.habilidad !== -1) habilidades[estado.habilidad].usa.forEach((i) => unir(habilidades[estado.habilidad].lugar, planetas[i].lugar));
    enlaces.geometry.setDrawRange(0, n);
    linea.needsUpdate = true;

    // Botones HTML sobre cada cuerpo; se ocultan si algo los tapa.
    const discos = [{ lugar: sol.position, radio: RADIO_SOL * tamanoSol }, ...planetas].map((c) => ({ ...pantalla(c.lugar), r: medida(c.lugar, c.radio), dueno: c.boton }));
    const poner = (boton, lugar, r, fuerza) => {
      const s = pantalla(lugar);
      const tapado = s.hondo > 1 || discos.some((d) => d.dueno !== boton && d.hondo < s.hondo && Math.hypot(d.x - s.x, d.y - s.y) < d.r * 0.96);
      boton.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`;
      boton.style.setProperty('--r', `${r.toFixed(1)}px`);
      boton.style.opacity = tapado ? 0 : fuerza;
      boton.style.pointerEvents = tapado || fuerza < 0.1 ? 'none' : '';
      boton.style.zIndex = Math.round((1 - s.hondo) * 1e5);
    };
    planetas.forEach((p, i) => poner(p.boton, p.lugar, medida(p.lugar, p.radio), estado.proyecto === -1 ? (ancho <= 900 && p.fuerza < 0.5 ? 0 : 0.35 + 0.65 * p.fuerza) : estado.proyecto === i ? 1 : 0));
    habilidades.forEach((h, i) => {
      const otra = estado.habilidad !== -1 && estado.habilidad !== i;
      poner(h.boton, h.lugar, 0, elegido ? (lunas.includes(h) ? 1 : 0) : otra ? 0.35 : 1);
    });
    renderer.render(escena, camara);
    listo = true;
  }

  // ---- Ciclo: solo dibuja cuando la sección está en pantalla ----
  let cuadro = 0, antes = 0, visible = false;
  let cuadros = 0, demora = 0;
  // Si el equipo no alcanza unos 35 cuadros por segundo, baja la resolución para que siga fluido.
  function cuidarRitmo(ms) {
    if (ms > 400) return; // pestaña que vuelve, no un equipo lento
    demora += ms;
    if (++cuadros < 40) return;
    if (demora / cuadros > 28 && nitidez > 0.7) { nitidez *= 0.75; medir(); }
    cuadros = demora = 0;
  }
  const ciclo = (ahora) => {
    cuidarRitmo(ahora - antes);
    dibujar(Math.min(0.05, (ahora - antes) / 1000));
    antes = ahora;
    cuadro = requestAnimationFrame(ciclo);
  };
  function activar() {
    cancelAnimationFrame(cuadro);
    if (!visible) return;
    if (quieto) { dibujar(0); return; }
    antes = performance.now();
    cuadro = requestAnimationFrame(ciclo);
  }
  medir();
  dibujar(0);
  new ResizeObserver(() => { medir(); dibujar(0); }).observe(mapa);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; activar(); }, { rootMargin: '-12% 0px' }).observe(seccion);
  if (!quieto) mapa.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { raton.x = e.clientX / innerWidth - 0.5; raton.y = e.clientY / innerHeight - 0.5; } });

  return {
    elegir(proyecto, habilidad) { Object.assign(estado, { proyecto, habilidad }); if (quieto) dibujar(0); },
    pausar(si) { estado.pausa = si; },
  };
}
