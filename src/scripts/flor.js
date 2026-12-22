// Flor de datos: cada punto tiene un lugar en la flor y otro disperso.
// `orden` va de 0 (datos dispersos) a 1 (flor formada).

const PETALOS = 5;
const COLORES = ['#0f4a45', '#14655d', '#198377', '#1fa595', '#25d0ba', '#62dccb', '#cbede6'];
const azar = (min, max) => min + Math.random() * (max - min);

// Punto de un pétalo. `largo` va de la base (0) a la punta (1); `lado`, de -1 a 1.
function puntoDePetalo(petalo, interior) {
  const enBorde = Math.random() < 0.13;
  const enNervio = Math.random() < 0.72;
  const largo = enBorde ? azar(0.97, 1) : Math.sqrt(Math.random());
  let lado = azar(-1, 1);
  if (enNervio && !enBorde) lado = Math.round(lado * 6) / 6 + azar(-0.014, 0.014);

  const escala = interior ? 0.6 : 1;
  const ancho = 0.6 * Math.sin(Math.PI * (0.05 + largo * 0.8) ** 1.25);
  const ondas = Math.sin(lado * 9 + petalo * 2.1);
  const x = largo * (1 - 0.2 * lado * lado) * (1 + 0.035 * ondas * largo) * escala;
  const y = lado * ancho * escala;
  const z = (0.3 * largo ** 2 + 0.09 * ondas * largo ** 3 - 0.14 * lado * lado) * escala + (interior ? 0.16 : 0);

  const giro = (petalo / PETALOS) * Math.PI * 2 - Math.PI / 2 + (interior ? 0.5 : 0);
  const luz = 0.2 + 0.42 * largo ** 1.4 + 0.16 * ondas * largo + (enBorde ? 0.3 : 0) + (enNervio ? 0.06 : 0);
  return {
    petalo, largo,
    x: x * Math.cos(giro) - y * Math.sin(giro),
    y: x * Math.sin(giro) + y * Math.cos(giro),
    z, luz, tamano: azar(1, 1.8),
  };
}

function puntoDelCentro() {
  const angulo = azar(0, Math.PI * 2);
  const radio = 0.17 * Math.sqrt(Math.random());
  return { petalo: -1, largo: 0, x: Math.cos(angulo) * radio, y: Math.sin(angulo) * radio, z: 0.3 + azar(-0.08, 0.08), luz: azar(0.7, 1), tamano: azar(1, 2) };
}

export function crearFlor(canvas) {
  const ctx = canvas.getContext('2d');
  const total = Number(canvas.dataset.puntos);
  const puntos = Array.from({ length: total }, (_, i) => {
    const p = i < total * 0.05 ? puntoDelCentro() : puntoDePetalo(i % PETALOS, i % 10 >= 6);
    // Posición dispersa, retraso para que no lleguen todos a la vez y color final.
    p.dx = azar(-1.35, 1.35);
    p.dy = azar(-1.35, 1.35);
    p.retraso = p.largo * 0.35 + azar(0, 0.25);
    p.color = COLORES[Math.max(0, Math.min(COLORES.length - 1, Math.floor(p.luz * COLORES.length)))];
    return p;
  });

  const flor = { orden: 0, activo: -1, dibujar };
  const brillo = new Array(PETALOS).fill(1);
  let lado = 0;

  function medir() {
    const densidad = Math.min(devicePixelRatio || 1, 2);
    lado = Math.round(canvas.clientWidth * densidad);
    canvas.width = canvas.height = lado;
  }

  // `inmediato` salta la transición del brillo (para movimiento reducido).
  function dibujar(segundos = 0, inmediato = false) {
    if (!lado) medir();
    if (!lado) return;
    ctx.clearRect(0, 0, lado, lado);

    for (let i = 0; i < PETALOS; i++) {
      const meta = flor.activo === -1 ? 1 : flor.activo === i ? 1.5 : 0.22;
      brillo[i] += (meta - brillo[i]) * (inmediato ? 1 : 0.12);
    }

    // Balanceo lento y una inclinación fija que le da volumen.
    const giro = Math.sin(segundos * 0.35) * 0.09;
    const inclinacion = 0.5 + Math.sin(segundos * 0.5) * 0.05;
    const cosG = Math.cos(giro), senG = Math.sin(giro);
    const cosI = Math.cos(inclinacion), senI = Math.sin(inclinacion);
    const escala = lado * 0.43;
    const centroY = lado * 0.54;
    const unidad = Math.max(1, lado / 520);

    for (const p of puntos) {
      const avance = Math.max(0, Math.min(1, flor.orden * 1.6 - p.retraso));
      const t = 1 - (1 - avance) ** 3;
      const gx = p.x * cosG - p.y * senG;
      const gy = p.x * senG + p.y * cosG;
      const x = p.dx + (gx - p.dx) * t;
      const y = p.dy + (gy * cosI - p.z * senI - p.dy) * t;
      const luz = p.petalo === -1 ? 1 : brillo[p.petalo];

      ctx.globalAlpha = Math.min(1, (0.35 + 0.6 * t) * luz);
      ctx.fillStyle = luz > 1.25 && p.luz > 0.35 ? COLORES[6] : p.color;
      const s = p.tamano * unidad * (luz > 1.25 ? 1.25 : 1);
      ctx.fillRect(lado / 2 + x * escala, centroY + y * escala, s, s);
    }
    ctx.globalAlpha = 1;
  }

  new ResizeObserver(() => { medir(); dibujar(0, true); }).observe(canvas);
  return flor;
}
