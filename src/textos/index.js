import es from './es.js';
import en from './en.js';

// Para agregar un idioma: copia es.js, tradúcelo y añádelo a esta lista.
// El primero es el principal y vive en "/"; los demás, en "/codigo/".
export const idiomas = [
  { codigo: 'es', nombre: 'Español', ruta: '/', textos: es },
  { codigo: 'en', nombre: 'English', ruta: '/en/', textos: en },
];

// Detiene la compilación si a un idioma le falta (o le sobra) algún texto.
function comparar(base, otro, camino) {
  if (typeof base !== typeof otro) throw new Error(`Traducción incompleta: ${camino}`);
  if (base === null || typeof base !== 'object') return;
  const claves = new Set([...Object.keys(base), ...Object.keys(otro)]);
  for (const clave of claves) comparar(base[clave], otro[clave], `${camino}.${clave}`);
}
for (const { codigo, textos } of idiomas) comparar(es, textos, codigo);
