// Sistema solar de herramientas. Cada una es un planeta y sus lunas son los proyectos que la usan.
// Sale de dos campos del panel: "Herramientas" (información general) y "Herramientas que usa" (cada proyecto).
import { siPython, siPandas, siJupyter, siR, siGithub, siJavascript, siDocker, siDjango, siArduino, siEspressif, siSupabase, siDotnet, siPhp, siTensorflow, siPytorch, siScikitlearn } from 'simple-icons';
import { general, proyectos, campo } from './contenido.js';

const excel = 'M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2Zm3.2 5 3.5 5-3.7 5h2.5l2.5-3.6L14.5 17H17l-3.7-5 3.5-5h-2.4L12 10.5 9.6 7H7.2Z';
const baseDatos = 'M12 2c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3ZM4 7.7c1.7 1.2 4.7 1.8 8 1.8s6.3-.6 8-1.8V12c0 1.7-3.6 3-8 3s-8-1.3-8-3V7.7Zm0 7c1.7 1.2 4.7 1.8 8 1.8s6.3-.6 8-1.8V19c0 1.7-3.6 3-8 3s-8-1.3-8-3v-4.3Z';
const barras = 'M4 13h4v8H4zM10 8h4v13h-4zM16 3h4v18h-4z';
const red = 'M5 3a3 3 0 1 1-1 5.8v6.4a3 3 0 1 1-1 0V8.8A3 3 0 0 1 5 3Zm14 6a3 3 0 1 1-2.8 4H7.5v-1h8.7A3 3 0 0 1 19 9Z';
const estrella = 'M12 1c.8 7 4 10.2 11 11-7 .8-10.2 4-11 11-.8-7-4-10.2-11-11 7-.8 10.2-4 11-11Z';

// De adentro hacia afuera. Una herramienta que no esté aquí va a la última órbita, con una estrella.
export const ORBITAS = ['ia', 'datos', 'software'];
const catalogo = [
  { nombre: 'scikit-learn', patron: /scikit/i, orbita: 'ia', icono: siScikitlearn.path },
  { nombre: 'Machine Learning', patron: /machine learning/i, orbita: 'ia', icono: red },
  { nombre: 'VL-JEPA', patron: /jepa/i, orbita: 'ia', icono: estrella },
  { nombre: 'TensorFlow', patron: /tensorflow/i, orbita: 'ia', icono: siTensorflow.path },
  { nombre: 'PyTorch', patron: /pytorch/i, orbita: 'ia', icono: siPytorch.path },
  { nombre: 'Python', patron: /^python/i, orbita: 'datos', icono: siPython.path },
  { nombre: 'R', patron: /^r$/i, orbita: 'datos', icono: siR.path },
  { nombre: 'SQL', patron: /sql/i, orbita: 'datos', icono: baseDatos },
  { nombre: 'Jupyter', patron: /jupyter/i, orbita: 'datos', icono: siJupyter.path },
  { nombre: 'pandas', patron: /pandas/i, orbita: 'datos', icono: siPandas.path },
  { nombre: 'Excel', patron: /excel/i, orbita: 'datos', icono: excel },
  { nombre: 'Power BI', patron: /power ?bi/i, orbita: 'datos', icono: barras },
  { nombre: 'Git', patron: /^git/i, orbita: 'software', icono: siGithub.path },
  { nombre: 'PHP', patron: /^php/i, orbita: 'software', icono: siPhp.path },
  { nombre: 'JavaScript', patron: /javascript/i, orbita: 'software', icono: siJavascript.path },
  { nombre: 'ESP32', patron: /esp32/i, orbita: 'software', icono: siEspressif.path },
  { nombre: 'C#', patron: /c#|\.net/i, orbita: 'software', icono: siDotnet.path },
  { nombre: 'Django', patron: /django/i, orbita: 'software', icono: siDjango.path },
  { nombre: 'Docker', patron: /docker/i, orbita: 'software', icono: siDocker.path },
  { nombre: 'Supabase', patron: /supabase/i, orbita: 'software', icono: siSupabase.path },
  { nombre: 'Arduino', patron: /arduino/i, orbita: 'software', icono: siArduino.path },
];

const usa = (p) => p.tecnologias?.length ? p.tecnologias : (p.etiquetas ?? []);

export function planetas(idioma) {
  const nombradas = [...campo(general, 'herramientas', idioma), ...proyectos.flatMap((p) => p.tecnologias ?? [])];
  const nuevas = [...new Set(nombradas)].filter((n) => !catalogo.some((c) => c.patron.test(n)))
    .map((nombre) => ({ nombre, patron: { test: (n) => n === nombre }, orbita: 'software', icono: estrella }));
  return [...catalogo, ...nuevas]
    .filter((c) => nombradas.some((n) => c.patron.test(n)))
    .map(({ nombre, patron, orbita, icono }) => ({
      nombre, orbita, icono,
      proyectos: proyectos.flatMap((p, i) => (usa(p).some((n) => patron.test(n)) ? [{ ancla: `#proyecto-${i + 1}`, nombre: campo(p, 'nombre', idioma) }] : [])),
    }));
}
