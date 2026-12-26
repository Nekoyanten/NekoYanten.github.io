// Copia el editor del panel (Sveltia CMS) a public/admin/panel antes de compilar.
// Así el panel se sirve desde este mismo sitio y con una versión fija.
import { cpSync, rmSync } from 'node:fs';

const destino = 'public/admin/panel';
rmSync(destino, { recursive: true, force: true });
cpSync('node_modules/@sveltia/cms/dist', destino, { recursive: true, filter: (ruta) => !ruta.endsWith('.map') });
