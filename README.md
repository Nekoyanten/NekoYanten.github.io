# Portafolio de Nicolas Yantén

Sitio en español e inglés hecho con [Astro](https://astro.build) y [GSAP](https://gsap.com).

    npm install     # instalar (Node 22.23.4 o superior)
    npm run dev     # ver en http://localhost:4321
    npm run build   # compilar en dist/

- Contenido (proyectos, certificados, experiencia, fotos): panel en `/admin/`, que guarda en `src/contenido/`
- Textos fijos: `src/textos/`
- Flor de datos: cifras en `src/datos/flor.json`, dibujo en `src/scripts/flor.js`
- Sistema solar: `src/datos/sistema.js` (órbita e ícono de cada herramienta)
- Formulario de contacto: llega al correo del panel por medio de [FormSubmit](https://formsubmit.co)
- Colores y estilos comunes: `src/estilos/base.css`

Cada push a `main` publica el sitio en GitHub Pages.
