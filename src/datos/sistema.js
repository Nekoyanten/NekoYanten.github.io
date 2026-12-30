// Habilidades del sistema solar: las luces del cinturón y los proyectos (planetas) que las usan.
// Sale de dos campos del panel: "Herramientas" (información general) y "Herramientas que usa" (cada proyecto).
import { siPython, siPandas, siJupyter, siR, siGithub, siJavascript, siDocker, siDjango, siArduino, siEspressif, siSupabase, siDotnet, siPhp, siTensorflow, siPytorch, siScikitlearn, siTypescript, siReact, siNextdotjs } from 'simple-icons';
import { general, proyectos, campo } from './contenido.js';

const excel = 'M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2Zm3.2 5 3.5 5-3.7 5h2.5l2.5-3.6L14.5 17H17l-3.7-5 3.5-5h-2.4L12 10.5 9.6 7H7.2Z';
const baseDatos = 'M12 2c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3ZM4 7.7c1.7 1.2 4.7 1.8 8 1.8s6.3-.6 8-1.8V12c0 1.7-3.6 3-8 3s-8-1.3-8-3V7.7Zm0 7c1.7 1.2 4.7 1.8 8 1.8s6.3-.6 8-1.8V19c0 1.7-3.6 3-8 3s-8-1.3-8-3v-4.3Z';
const barras = 'M4 13h4v8H4zM10 8h4v13h-4zM16 3h4v18h-4z';
const red = 'M5 3a3 3 0 1 1-1 5.8v6.4a3 3 0 1 1-1 0V8.8A3 3 0 0 1 5 3Zm14 6a3 3 0 1 1-2.8 4H7.5v-1h8.7A3 3 0 0 1 19 9Z';
const estrella = 'M12 1c.8 7 4 10.2 11 11-7 .8-10.2 4-11 11-.8-7-4-10.2-11-11 7-.8 10.2-4 11-11Z';

const documento = 'M5 2h9l5 5v5.1a6 6 0 0 0-7.6 8.9H5a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2Zm2 6v1.5h7V8H7Zm0 4v1.5h4V12H7Zm9.5 1.5a4 4 0 0 1 3.3 6.2l2.4 2.4-1.2 1.2-2.4-2.4a4 4 0 1 1-2.1-7.4Zm0 1.7a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6Z';

// Una herramienta que no esté en el catálogo queda en 'software', con una estrella.
export const GRUPOS = ['ia', 'datos', 'software'];
const catalogo = [
  { nombre: 'scikit-learn', patron: /scikit/i, grupo: 'ia', icono: siScikitlearn.path },
  { nombre: 'Machine Learning', patron: /machine learning/i, grupo: 'ia', icono: red },
  { nombre: 'RAG', patron: /^rag$/i, grupo: 'ia', icono: documento },
  { nombre: 'VL-JEPA', patron: /jepa/i, grupo: 'ia', icono: estrella },
  { nombre: 'TensorFlow', patron: /tensorflow/i, grupo: 'ia', icono: siTensorflow.path },
  { nombre: 'PyTorch', patron: /pytorch/i, grupo: 'ia', icono: siPytorch.path },
  { nombre: 'Python', patron: /^python/i, grupo: 'datos', icono: siPython.path },
  { nombre: 'R', patron: /^r$/i, grupo: 'datos', icono: siR.path },
  { nombre: 'SQL', patron: /sql/i, grupo: 'datos', icono: baseDatos },
  { nombre: 'Jupyter', patron: /jupyter/i, grupo: 'datos', icono: siJupyter.path },
  { nombre: 'pandas', patron: /pandas/i, grupo: 'datos', icono: siPandas.path },
  { nombre: 'Excel', patron: /excel/i, grupo: 'datos', icono: excel },
  { nombre: 'Power BI', patron: /power ?bi/i, grupo: 'datos', icono: barras },
  { nombre: 'Git', patron: /^git/i, grupo: 'software', icono: siGithub.path },
  { nombre: 'PHP', patron: /^php/i, grupo: 'software', icono: siPhp.path },
  { nombre: 'JavaScript', patron: /javascript/i, grupo: 'software', icono: siJavascript.path },
  { nombre: 'TypeScript', patron: /typescript/i, grupo: 'software', icono: siTypescript.path },
  { nombre: 'React', patron: /^react/i, grupo: 'software', icono: siReact.path },
  { nombre: 'Next.js', patron: /next/i, grupo: 'software', icono: siNextdotjs.path },
  { nombre: 'ESP32', patron: /esp32/i, grupo: 'software', icono: siEspressif.path },
  { nombre: 'C#', patron: /c#|\.net/i, grupo: 'software', icono: siDotnet.path },
  { nombre: 'Django', patron: /django/i, grupo: 'software', icono: siDjango.path },
  { nombre: 'Docker', patron: /docker/i, grupo: 'software', icono: siDocker.path },
  { nombre: 'Supabase', patron: /supabase/i, grupo: 'software', icono: siSupabase.path },
  { nombre: 'Arduino', patron: /arduino/i, grupo: 'software', icono: siArduino.path },
];

const usa = (p) => p.tecnologias?.length ? p.tecnologias : (p.etiquetas ?? []);

export function habilidades(idioma) {
  const nombradas = [...campo(general, 'herramientas', idioma), ...proyectos.flatMap((p) => p.tecnologias ?? [])];
  const nuevas = [...new Set(nombradas)].filter((n) => !catalogo.some((c) => c.patron.test(n)))
    .map((nombre) => ({ nombre, patron: { test: (n) => n === nombre }, grupo: 'software', icono: estrella }));
  return [...catalogo, ...nuevas]
    .filter((c) => nombradas.some((n) => c.patron.test(n)))
    .map(({ nombre, patron, grupo, icono }) => ({
      nombre, grupo, icono,
      usa: proyectos.flatMap((p, i) => (usa(p).some((n) => patron.test(n)) ? [i] : [])),
    }));
}
