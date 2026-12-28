// Textos fijos de la página. Lo que cambia seguido se edita en /admin/.
export default {
  meta: {
    titulo: 'Nicolas Yanten | Data & AI Analyst',
    descripcion: 'Portfolio of Nicolas Yanten, data and AI analyst in Pasto, Colombia: research, software projects, experience and CV.'
  },
  nav: {
    saltar: 'Skip to content',
    menu: 'Menu',
    idioma: 'Language',
    enlaces: [
      {
        id: 'proyectos',
        texto: 'Projects'
      },
      {
        id: 'universo',
        texto: 'Universe'
      },
      {
        id: 'sobre-mi',
        texto: 'About'
      },
      {
        id: 'trayectoria',
        texto: 'Experience'
      },
      {
        id: 'certificados',
        texto: 'Certificates'
      },
      {
        id: 'contacto',
        texto: 'Contact'
      }
    ]
  },
  portada: {
    cv: 'Download CV',
    proyectos: 'View projects',
    altFoto: 'Nicolas Yanten smiling, wearing glasses, a white shirt and a grey cardigan',
    cvOtroIdioma: '(Spanish)'
  },
  proyectos: {
    titulo: 'Projects',
    todos: 'See all on GitHub',
    codigo: 'View code',
    probar: 'Try it (in Spanish)',
    carrusel: 'carousel',
    diapositiva: 'project',
    anterior: 'Previous project',
    siguiente: 'Next project',
    pausar: 'Pause rotation',
    reanudar: 'Resume rotation',
    elegir: 'Choose a project',
    posicion: '{n} of {total}'
  },
  sobre: {
    titulo: 'About me',
    areasTitulo: 'What I do'
  },
  proceso: {
    titulo: 'My process',
    pasos: [
      {
        nombre: 'Ask',
        texto: 'Which decision is needed and which data answers it.'
      },
      {
        nombre: 'Clean',
        texto: 'Fix errors, gaps and duplicates.'
      },
      {
        nombre: 'Explore',
        texto: 'Look for patterns and for cases that do not fit.'
      },
      {
        nombre: 'Model',
        texto: 'Test hypotheses and train models.'
      },
      {
        nombre: 'Communicate',
        texto: 'Explain the result so that it gets used.'
      }
    ]
  },
  universo: {
    titulo: 'My universe',
    ayuda: 'The planets are my projects and the lights are my skills. Select any of them to get closer.',
    habilidades: 'Skills',
    ninguno: 'I use it, but it has no published project here yet.',
    uno: 'I used it in 1 project:',
    varios: 'I used it in {n} projects:',
    volver: 'Back to the system',
    pausar: 'Pause',
    reanudar: 'Spin',
    grupos: {
      ia: 'Artificial intelligence',
      datos: 'Data analysis',
      software: 'Software'
    }
  },
  trayectoria: {
    titulo: 'Background',
    experienciaTitulo: 'Experience',
    educacionTitulo: 'Education'
  },
  logros: {
    titulo: 'Achievements'
  },
  contacto: {
    titulo: 'Let’s create something',
    firma: 'amazing',
    whatsapp: 'Message me on WhatsApp',
    llamar: 'Call',
    saludo: 'Hi Nicolas, I saw your portfolio and would like to talk.',
    formulario: {
      nombre: 'Name',
      correo: 'Email',
      mensaje: 'Message',
      errorNombre: 'Enter your name.',
      errorCorreo: 'Enter a full email address, like ana@company.com.',
      errorMensaje: 'Enter a message of at least 10 characters.',
      enviar: 'Send message',
      enviando: 'Sending…',
      gracias: 'Thank you, {nombre}. Your message was sent and I will reply to {correo}.',
      fallo: 'It could not be sent. Your message is still here: try again or send it another way.',
      porCorreo: 'Open it in my email app',
      privacidad: 'I only use your details to reply to you. The form is delivered by FormSubmit.'
    },
    asunto: 'Contact from your portfolio',
    altFoto: 'Portrait of Nicolas Yanten',
    cierre: 'Thank you for visiting'
  },
  certificados: {
    titulo: 'Certificates',
    ver: 'View certificate'
  }
};
