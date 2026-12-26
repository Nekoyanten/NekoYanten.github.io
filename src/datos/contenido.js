// Lee lo que se edita en /admin/. Cada archivo de src/contenido/ es una entrada.
import general from '../contenido/general.json';

const leer = (archivos) => Object.values(archivos).filter((e) => e.visible !== false);
const porOrden = (a, b) => (a.orden ?? Infinity) - (b.orden ?? Infinity);

export { general };
export const proyectos = leer(import.meta.glob('../contenido/proyectos/*.json', { eager: true, import: 'default' })).sort(porOrden);
export const experiencia = leer(import.meta.glob('../contenido/experiencia/*.json', { eager: true, import: 'default' })).sort(porOrden);
export const educacion = leer(import.meta.glob('../contenido/educacion/*.json', { eager: true, import: 'default' })).sort(porOrden);
export const logros = leer(import.meta.glob('../contenido/logros/*.json', { eager: true, import: 'default' })).sort(porOrden);
export const certificados = leer(import.meta.glob('../contenido/certificados/*.json', { eager: true, import: 'default' }))
  .sort((a, b) => (b.fecha || '').localeCompare(a.fecha || '')); // el más reciente primero

// Devuelve un campo en el idioma pedido. Si no está traducido, usa el español.
export function campo(entrada, nombre, idioma) {
  const traducido = idioma === 'es' ? undefined : entrada[`${nombre}_${idioma}`];
  return traducido?.length ? traducido : (entrada[nombre] ?? '');
}

export function mesYAno(fecha, idioma) {
  if (!fecha) return '';
  return new Intl.DateTimeFormat(idioma, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(fecha));
}
