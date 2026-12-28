// Flor de datos: cada pétalo es un mes de exportaciones y cada punto, US$ 50 mil.
// Los mismos puntos toman otra forma en cada paso del proceso.
import { meses } from '../datos/flor.json';

export const PASOS = 5;
export const USD_POR_PUNTO = 50_000;
const FLOR = PASOS - 1;
const COLORES = ['#1d8a7d', '#22a393', '#2abda9', '#3fe3cb', '#72efdc', '#a8f7ea', '#f0fffb'];
const MAXIMO = Math.max(...meses.map((m) => m.usd));
const DURACION = 1.5; // segundos que tarda un punto en llegar
const DEMORA = 0.8; // diferencia entre el primero que sale y el último

const azar = (min, max) => min + Math.random() * (max - min);
const anguloDe = (mes) => (mes / meses.length) * Math.PI * 2 - Math.PI / 2;
// El área del pétalo es proporcional al valor; por eso el largo va con la raíz.
const largoDe = (usd) => 0.93 * Math.sqrt(usd / MAXIMO);

// 1. Preguntar: un signo de interrogación entre datos dispersos.
function pregunta() {
  if (Math.random() < 0.42) return { x: azar(-1.05, 1.05), y: azar(-1.05, 1.05), luz: azar(0, 0.4) };
  const t = Math.random();
  const grosor = [azar(-0.055, 0.055), azar(-0.055, 0.055)];
  const luz = azar(0.55, 1);
  if (t < 0.1) return { x: grosor[0] * 1.5, y: 0.72 + grosor[1] * 1.5, luz };
  if (t < 0.3) return { x: grosor[0], y: azar(0.12, 0.46), luz };
  const a = azar(-Math.PI, Math.PI * 0.5);
  return { x: Math.cos(a) * 0.38 + grosor[0], y: -0.27 + Math.sin(a) * 0.38 + grosor[1], luz };
}

// 2. Limpiar: una tabla con filas y columnas, sin huecos.
function tabla(i, total) {
  const columnas = 12, filas = 14;
  const celda = Math.floor((i / total) * columnas * filas);
  const c = celda % columnas, f = Math.floor(celda / columnas);
  const largo = 0.05 + 0.02 * ((c * 5 + f * 3) % 3);
  return {
    x: -0.95 + (c + 0.5) * (1.9 / columnas) + azar(-largo, largo) * 0.8,
    y: -0.8 + (f + 0.5) * (1.6 / filas) + azar(-0.014, 0.014),
    luz: f === 0 ? azar(0.75, 1) : c === 0 ? azar(0.5, 0.75) : azar(0.2, 0.5),
  };
}

// 3. Explorar: una barra por mes, con los mismos puntos que tendrá su pétalo.
function barra(mes, parte) {
  const alto = 1.6 * (meses[mes].usd / MAXIMO);
  return { x: -0.93 + (mes + 0.5) * 0.155 + azar(-0.05, 0.05), y: 0.82 - parte * alto, luz: 0.25 + 0.6 * parte };
}

// 4. Modelar: una red con sus capas y conexiones.
const CAPAS = [4, 6, 6, 3, 1];
const nodo = (capa, n) => ({ x: -0.9 + capa * 0.45, y: (n - (CAPAS[capa] - 1) / 2) * 0.29 });
function red() {
  const capa = Math.floor(azar(0, CAPAS.length));
  if (Math.random() < 0.3) {
    const c = nodo(capa, Math.floor(azar(0, CAPAS[capa])));
    const a = azar(0, Math.PI * 2), r = 0.055 * Math.sqrt(Math.random());
    return { x: c.x + Math.cos(a) * r, y: c.y + Math.sin(a) * r, luz: azar(0.65, 1) };
  }
  const de = Math.min(capa, CAPAS.length - 2);
  const a = nodo(de, Math.floor(azar(0, CAPAS[de]))), b = nodo(de + 1, Math.floor(azar(0, CAPAS[de + 1])));
  const t = Math.round(Math.random() * 26) / 26;
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, luz: azar(0.1, 0.45) };
}

// 5. Comunicar: la flor.
function petalo(mes) {
  const largo = largoDe(meses[mes].usd);
  const borde = Math.random() < 0.2;
  const t = borde ? Math.random() : Math.random() ** 0.62;
  let lado = borde ? Math.sign(Math.random() - 0.5) : azar(-1, 1);
  if (!borde && Math.random() < 0.8) lado = Math.round(lado * 4) / 4 + azar(-0.02, 0.02); // nervios
  const ancho = 0.3 * largo * Math.sin(Math.PI * t ** 1.35) ** 0.8;
  const x = 0.07 + t * largo, y = lado * ancho, a = anguloDe(mes);
  return {
    x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a),
    luz: borde ? azar(0.6, 0.95) : 0.12 + 0.5 * t + 0.12 * Math.abs(lado),
  };
}

export function crearFlor(canvas) {
  const ctx = canvas.getContext('2d');
  const conDetalle = 'detalle' in canvas.dataset; // escala, meses y selección
  const idioma = document.documentElement.lang;
  const nombreMes = (m) => new Intl.DateTimeFormat(idioma, { month: 'short', timeZone: 'UTC' }).format(new Date(`${m}-01`)).replace('.', '');

  const suma = meses.reduce((s, m) => s + m.usd, 0);
  const total = conDetalle ? suma / USD_POR_PUNTO : 1500;
  const puntos = meses.flatMap(({ usd }, mes) => {
    const n = Math.max(1, Math.round((usd / suma) * total));
    return Array.from({ length: n }, (_, k) => ({ mes, parte: (k + 0.5) / n }));
  });
  const lugares = puntos.map((_, i) => i).sort(() => Math.random() - 0.5);
  puntos.forEach((p, i) => {
    p.formas = [pregunta(), tabla(lugares[i], puntos.length), barra(p.mes, p.parte), red(), petalo(p.mes)];
    p.de = p.ahora = { x: azar(-1.3, 1.3), y: azar(-1.3, 1.3), luz: 0.3 };
    p.demora = azar(0, DEMORA);
    p.fase = azar(0, Math.PI * 2);
    p.tamano = azar(1, 1.8);
  });

  const flor = { paso: FLOR, activo: -1, ir, dibujar, mesEn };
  let lado = 0, inicio = null, pendiente = true;

  function medir() {
    lado = Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 2));
    canvas.width = canvas.height = lado;
  }

  function ir(paso) {
    flor.paso = paso;
    flor.activo = -1;
    puntos.forEach((p) => { p.de = p.ahora; });
    pendiente = true;
  }

  // Mes que hay bajo una posición del canvas, o -1.
  function mesEn(x, y) {
    const px = (x / canvas.clientWidth - 0.5) / 0.44, py = (y / canvas.clientHeight - 0.5) / 0.44;
    if (flor.paso === FLOR) {
      if (Math.hypot(px, py) > 1.15 || Math.hypot(px, py) < 0.05) return -1;
      return Math.round(((Math.atan2(py, px) + Math.PI / 2) / (Math.PI * 2)) * meses.length + meses.length) % meses.length;
    }
    const barra = Math.floor((px + 0.93) / 0.155);
    return flor.paso === 2 && barra >= 0 && barra < meses.length ? barra : -1;
  }

  function dibujarEscala(centro, escala, fuerza) {
    const letra = Math.max(12 * (lado / canvas.clientWidth), lado * 0.022);
    ctx.font = `500 ${letra}px "Hanken Grotesk Variable", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = '#bef0e6';
    ctx.lineWidth = Math.max(1, lado / 900);
    if (flor.paso === FLOR) {
      [10e6, 25e6, 50e6].forEach((usd) => {
        ctx.globalAlpha = 0.2 * fuerza;
        ctx.beginPath();
        ctx.arc(centro, centro, (0.07 + largoDe(usd)) * escala, 0, Math.PI * 2);
        ctx.stroke();
      });
    }
    meses.forEach(({ mes, usd }, i) => {
      const a = anguloDe(i);
      const enFlor = flor.paso === FLOR;
      const x = enFlor ? Math.cos(a) * 1.085 : -0.93 + (i + 0.5) * 0.155;
      const y = enFlor ? Math.sin(a) * 1.085 : 0.94;
      ctx.globalAlpha = (flor.activo === -1 || flor.activo === i ? 1 : 0.55) * fuerza;
      ctx.fillStyle = flor.activo === i ? '#3fe3cb' : '#d5e9e4';
      const nombre = nombreMes(mes);
      const mitad = ctx.measureText(nombre).width / 2 + 1;
      ctx.fillText(nombre, Math.max(mitad, Math.min(lado - mitad, centro + x * escala)), centro + y * escala);
      if (!enFlor) return;
      // Punta del pétalo: marca el valor exacto sobre la escala.
      const r = (0.07 + largoDe(usd)) * escala;
      ctx.fillStyle = '#f0fffb';
      ctx.beginPath();
      ctx.arc(centro + Math.cos(a) * r, centro + Math.sin(a) * r, lado * 0.0055, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // `inmediato` salta el recorrido (para movimiento reducido).
  function dibujar(segundos = 0, inmediato = false) {
    if (!lado) medir();
    if (!lado) return;
    if (pendiente) { inicio = segundos; pendiente = false; }
    const pasado = inmediato ? Infinity : segundos - inicio;
    const centro = lado / 2;
    const escala = lado * (conDetalle ? 0.44 : 0.48);
    const unidad = Math.max(1, lado / 560);
    ctx.clearRect(0, 0, lado, lado);

    if (conDetalle && (flor.paso === FLOR || flor.paso === 2)) {
      dibujarEscala(centro, escala, Math.max(0, Math.min(1, pasado - 1.2)));
    }
    for (const p of puntos) {
      const avance = Math.max(0, Math.min(1, (pasado - p.demora) / DURACION));
      const t = avance < 0.5 ? 4 * avance ** 3 : 1 - (-2 * avance + 2) ** 3 / 2;
      const a = p.formas[flor.paso];
      p.ahora = { x: p.de.x + (a.x - p.de.x) * t, y: p.de.y + (a.y - p.de.y) * t, luz: p.de.luz + (a.luz - p.de.luz) * t };
      const temblor = inmediato ? 0 : Math.sin(segundos * 1.3 + p.fase) * 0.005;
      const elegido = flor.activo === p.mes;
      const color = Math.min(COLORES.length - 1, Math.floor(p.ahora.luz * COLORES.length) + (elegido ? 2 : 0));
      const s = p.tamano * unidad * (elegido ? 1.25 : 1);
      ctx.globalAlpha = flor.activo === -1 || elegido ? 0.9 : 0.25;
      ctx.fillStyle = COLORES[color];
      ctx.fillRect(centro + (p.ahora.x + temblor) * escala, centro + (p.ahora.y + temblor) * escala, s, s);
    }
    ctx.globalAlpha = 1;
  }

  new ResizeObserver(() => { medir(); if (flor.quieta) dibujar(0, true); }).observe(canvas);
  return flor;
}
