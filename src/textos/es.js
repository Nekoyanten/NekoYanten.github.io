// Textos fijos de la página. Lo que cambia seguido se edita en /admin/.
export default {
  meta: {
    titulo: 'Nicolas Yantén | Analista de Datos & IA',
    descripcion: 'Portafolio de Nicolas Yantén, analista de datos e IA en Pasto, Colombia: investigación, proyectos de software, experiencia y CV.'
  },
  nav: {
    saltar: 'Saltar al contenido',
    menu: 'Menú',
    idioma: 'Idioma',
    enlaces: [
      {
        id: 'proyectos',
        texto: 'Proyectos'
      },
      {
        id: 'sobre-mi',
        texto: 'Sobre mí'
      },
      {
        id: 'trayectoria',
        texto: 'Trayectoria'
      },
      {
        id: 'certificados',
        texto: 'Certificados'
      },
      {
        id: 'contacto',
        texto: 'Contacto'
      }
    ]
  },
  portada: {
    cv: 'Descargar CV',
    proyectos: 'Ver proyectos',
    altFoto: 'Nicolas Yantén sonriendo, con gafas, camisa blanca y saco gris',
    cvOtroIdioma: ''
  },
  proyectos: {
    titulo: 'Proyectos',
    todos: 'Ver todo en GitHub',
    codigo: 'Ver código',
    probar: 'Probarlo',
    carrusel: 'carrusel',
    diapositiva: 'proyecto',
    anterior: 'Proyecto anterior',
    siguiente: 'Proyecto siguiente',
    elegir: 'Elegir un proyecto',
    posicion: '{n} de {total}'
  },
  sobre: {
    titulo: 'Sobre mí',
    areasTitulo: 'Qué hago'
  },
  proceso: {
    titulo: 'Mi proceso',
    ayuda: 'Elige un paso: los mismos puntos cambian de forma.',
    pasos: [
      {
        nombre: 'Preguntar',
        texto: 'Qué decisión hay que tomar y qué dato la responde.'
      },
      {
        nombre: 'Limpiar',
        texto: 'Corregir errores, vacíos y duplicados.'
      },
      {
        nombre: 'Explorar',
        texto: 'Buscar patrones y casos que no encajan.'
      },
      {
        nombre: 'Modelar',
        texto: 'Probar hipótesis y entrenar modelos.'
      },
      {
        nombre: 'Comunicar',
        texto: 'Explicar el resultado para que se use.'
      }
    ],
    cita: 'De datos dispersos a algo con forma.',
    flor: {
      resumen: 'Nariño exportó US$ {total} millones en doce meses. Cada pétalo es un mes.',
      barras: 'Nariño exportó US$ {total} millones en doce meses. Cada barra es un mes.',
      lectura: '{mes}: US$ {valor} millones',
      nota: 'Datos reales del DANE, de {desde} a {hasta}. Cada punto son US$ 50 mil; a más ventas, más grande el pétalo.',
      fuente: 'Ver el proyecto',
      tabla: 'Ver las cifras',
      mes: 'Mes',
      valor: 'Millones de US$'
    }
  },
  herramientas: {
    titulo: 'Herramientas',
    ayuda: 'Cada planeta es una herramienta y cada luna, un proyecto donde la usé. Elige uno.',
    sol: 'proyectos',
    ninguno: 'La uso, pero aún no tiene un proyecto publicado aquí.',
    uno: 'La usé en 1 proyecto:',
    varios: 'La usé en {n} proyectos:',
    pausar: 'Pausar',
    reanudar: 'Girar',
    orbitas: {
      ia: 'Inteligencia artificial',
      datos: 'Análisis de datos',
      software: 'Software'
    }
  },
  trayectoria: {
    titulo: 'Trayectoria',
    experienciaTitulo: 'Experiencia',
    educacionTitulo: 'Educación'
  },
  logros: {
    titulo: 'Logros'
  },
  contacto: {
    titulo: 'Creemos algo',
    firma: 'increíble',
    whatsapp: 'Escribir por WhatsApp',
    llamar: 'Llamar al',
    saludo: 'Hola, Nicolas. Vi tu portafolio y quiero hablar contigo.',
    formulario: {
      nombre: 'Nombre',
      correo: 'Correo',
      mensaje: 'Mensaje',
      errorNombre: 'Escribe tu nombre.',
      errorCorreo: 'Escribe un correo completo, como ana@empresa.com.',
      errorMensaje: 'Escribe un mensaje de al menos 10 letras.',
      enviar: 'Enviar mensaje',
      enviando: 'Enviando…',
      gracias: 'Gracias, {nombre}. Tu mensaje se envió y te responderé a {correo}.',
      fallo: 'No se pudo enviar. Tu mensaje sigue aquí: inténtalo de nuevo o mándalo por otro medio.',
      porCorreo: 'Abrirlo en mi correo',
      privacidad: 'Uso tus datos solo para responderte. El envío pasa por FormSubmit.'
    },
    asunto: 'Contacto desde el portafolio',
    altFoto: 'Retrato de Nicolas Yantén',
    cierre: 'Gracias por tu visita'
  },
  certificados: {
    titulo: 'Certificados',
    ver: 'Ver certificado'
  }
};
