// Después de `astro build`: convierte los enlaces internos absolutos ("/ca/…", "/_astro/…", "/images/…")
// en relativos, para que la web funcione en la raíz del dominio, en cualquier subcarpeta o abierta desde el disco.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, dirname, sep } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

for (const file of walk(dist)) {
  if (file.endsWith('.html')) {
    const up = relative(dirname(file), dist).split(sep).filter(Boolean).map(() => '..').join('/');
    const prefix = up ? `${up}/` : './';
    let html = readFileSync(file, 'utf8');
    // atributos con ruta interna absoluta (no "//dominio")
    html = html.replace(/\b(href|src|poster|action)="\/(?!\/)([^"]*)"/g, (_, attr, path) => {
      let target = prefix + path;
      // enlaces a carpetas: apuntar a su index.html para que también funcione desde el disco
      if (attr === 'href') target = target.replace(/(^|\/)(#[^/]*)?$/, (m, slash, hash = '') => `${slash}index.html${hash}`);
      return `${attr}="${target}"`;
    });
    // redirección de la portada raíz
    html = html.replace(/content="0; url=\/([^"]*)"/, (_, p) => `content="0; url=./${p}index.html"`);
    writeFileSync(file, html);
  } else if (file.endsWith('.css')) {
    // las fuentes están en la misma carpeta _astro que el CSS
    writeFileSync(file, readFileSync(file, 'utf8').replace(/url\(\/_astro\//g, 'url('));
  }
}
console.log('Enlaces relativos aplicados');
