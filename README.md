# Sa Vall de Son Macià — web

Web de **Sa Vall de Son Macià** (https://www.savalldesonmacia.com), agroturisme en una possessió mallorquina del
segle XVI. Feta amb [Astro](https://astro.build) + Tailwind CSS, en català, castellà, anglès i alemany.

Substitueix el WordPress antic, que estava **infectat** (spam per a cercadors i portes del darrere). És una web
estàtica: sense WordPress, sense base de dades i sense plugins, així que no es pot tornar a infectar de la mateixa
manera. Només el formulari de contacte fa servir PHP.

La versió de WordPress netejada (abans de passar-la a codi) és a la branca `wordpress-limpio`.

## Ús

```bash
npm install
npm run dev      # desenvolupament a http://localhost:4321
npm run build    # genera la web a dist/ (amb enllaços relatius: scripts/relative-paths.mjs)
```

## On s'edita el contingut

| Què | On |
| --- | --- |
| Dades de contacte i titular (MHR Hotels SL, CIF, adreça, telèfon, correu) | `company` a `src/i18n/ui.ts` |
| Textos generals (menú, botons, formulari) en CA / ES / EN / DE | `src/i18n/ui.ts` |
| Textos de la casa, apartaments i com arribar | `src/content/content.json` (extrets de la web antiga) |
| Fotos | `public/images/` · llista de la galeria a `gallery` de `content.json` |
| Avís legal, privacitat i galetes | `src/content/legal.ts` |
| Motor de reserves (Octorate) | `src/components/BookingWidget.astro` (portada i contacte) |
| Formulari de contacte (PHP) | `public/api/contacto.php` → envia a `info@savalldesonmacia.com` |
| Redireccions de les adreces antigues, https, bloqueig de `wp-admin` | `public/.htaccess` |

## Formulari

`public/api/contacto.php` envia el missatge (nom, correu, telèfon, dates, persones i missatge) a
`info@savalldesonmacia.com` amb `mail()`. Si no arriba, es pot enviar per SMTP: copiar
`public/api/config.sample.php` com a `savall-form-config.php`, posar-hi la contrasenya del bústia i pujar-lo a
l'arrel de la web (o un nivell per damunt). Diagnòstic: `/api/contacto.php?check=1`.

## Publicació a IONOS

Pujar el contingut de `dist/` a la carpeta de la web (inclosos els fitxers ocults `.htaccess`). Els enllaços són
relatius: la web funciona igual a l'arrel del domini, dins una subcarpeta o oberta des de l'ordinador.
`.github/workflows/deploy.yml` ho fa tot sol per SFTP quan es configuren els secrets `SFTP_HOST`,
`SFTP_USER`, `SFTP_PASSWORD` i `SFTP_PATH`.
