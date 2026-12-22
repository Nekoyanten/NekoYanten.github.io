// Datos que no cambian con el idioma. Los textos traducibles están en src/textos/.

export const contacto = {
  correo: 'nyantensantacruz@gmail.com',
  github: 'https://github.com/Nekoyanten',
  linkedin: '', // Pega aquí la URL de tu perfil y aparecerá en Contacto.
};

export const cv = '/assets/cv/Nicolas-Yanten-CV.pdf';

export const fotos = {
  portada: { src: '/img/foto-portada.webp', ancho: 850, alto: 875 },
  contacto: { src: '/img/foto-contacto.webp', ancho: 360, alto: 450 },
};

// `id` une cada proyecto con su texto en src/textos/ y con su ilustración.
// `captura`: guarda la imagen en public/img/proyectos/ y escribe aquí su ruta,
// por ejemplo '/img/proyectos/gym.webp'. Si queda vacía se usa la ilustración.
// {idioma} se cambia por "es" o "en" cuando hay una imagen por idioma.
export const proyectos = [
  { id: 'investigacion', etiquetas: ['VL-JEPA', 'Machine Learning', 'Fintech'], enlace: '', captura: '' },
  { id: 'market', etiquetas: ['PHP', 'PostgreSQL', 'Bootstrap'], enlace: 'https://github.com/Nekoyanten/market--app', captura: '/img/proyectos/market.webp' },
  { id: 'gym', etiquetas: ['C#', 'ASP.NET Core', 'MVC'], enlace: 'https://github.com/Nekoyanten/GymYanten', captura: '/img/proyectos/gym.webp' },
  { id: 'tienda', etiquetas: ['C#', 'ASP.NET Core', 'MVC'], enlace: 'https://github.com/Nekoyanten/TiendaVirtualYanten', captura: '/img/proyectos/tienda.webp' },
  { id: 'iot', etiquetas: ['Arduino', 'Python', 'SQLite'], enlace: 'https://github.com/Nekoyanten/internet-of-things', captura: '/img/proyectos/iot-{idioma}.webp' },
];
