# Sa Vall de Son Macià — WordPress limpio

Web de **savalldesonmacia.com**, reconstruida a partir de la copia del servidor antiguo (diciembre de 2026),
que estaba **infectada**. La carpeta `web/` es un WordPress nuevo y limpio, listo para subir a IONOS.

## Qué se encontró en la copia antigua

WordPress 4.7 sin actualizar y el plugin **WP File Manager** (con una vulnerabilidad muy conocida), por donde
probablemente entraron. La infección incluía:

- **Spam para buscadores**: `index.php` y `goods.php` modificados para mostrar páginas de spam en japonés a Google.
- **Puertas traseras** con contraseña: `plugins.php`, `networks.php`, `defaults.php`, `dgjoiidgf.php` y decenas de
  archivos PHP falsos en `wp-content/` (`admin.php`, `edit.php`, `users.php`, `buy.php`…).
- **Plugins y tema falsos**: `acekhen`, `acethucavy`, `achekhysy`, `achypynu`, `acigumowo`, `vxerllv`, `zzrjzfs`,
  `121vn21k-…`, tema `o75denf8-…`, y tres archivos en `mu-plugins/` (se cargan solos).
- **Archivos maliciosos dentro del tema Divi** (`Divi/Divi/cache.php`, `includes/builder/languages/languages/`).
- **Carpetas de malware** en la raíz: `bc299*`, `boss2026yt`, `br2026yt`, `1773f321e8a6`, `images/`, `logs/`, `.tmb`,
  un segundo `wp-includes/` y dos carpetas dentro de `uploads/` (`2026/2026` y `2016/02/02`).
- Un `.htaccess` manipulado para proteger esos archivos.

## Qué contiene `web/`

| Parte | Origen |
| --- | --- |
| WordPress 7.1 en español | Descargado de wordpress.org y comprobado archivo por archivo con las sumas oficiales |
| Plugins Polylang, Cookie Notice y Background Music Menu | Descargados de nuevo de wordpress.org |
| Tema hijo «Sa Vall» (`themes/Divi-child`) | De la copia antigua: solo `style.css` y `screenshot.jpg`, revisados |
| `wp-content/uploads` | 338 fotos, vídeos y audios de la copia antigua, comprobados uno a uno; sin ningún PHP |
| `.htaccess` | Estándar de WordPress, con `wp-config.php` y `xmlrpc.php` bloqueados |
| `wp-content/uploads/.htaccess` | Impide ejecutar PHP en la carpeta de imágenes |

**No están** (a propósito):

- **Divi** (tema padre): estaba infectado y es de 2017. Hay que descargar la versión actual desde la cuenta de
  Elegant Themes (elegantthemes.com → Members Area → Downloads) y subirla a `wp-content/themes/Divi`.
- `wp-config.php`: tiene las contraseñas; no se guarda en este repositorio público.
- WP File Manager, All-in-One WP Migration, WP Super Cache, Multisite User Sync y Elegant Themes Updater.
- Las copias `.wpress` y `updraft` (contienen la base de datos con datos personales).
- `antic/`: la web antigua en Flash (Flash ya no funciona en ningún navegador).

## Publicar en IONOS

1. En el FTP, **borra todo lo subido de la copia antigua**.
2. Sube el contenido de `web/` (incluidos los archivos ocultos `.htaccess`).
3. Sube el `wp-config.php` nuevo, con los datos de la base de datos de IONOS rellenados.
4. Descarga Divi de Elegant Themes y súbelo a `wp-content/themes/Divi`.
5. Entra en `/wp-admin`: WordPress pedirá **actualizar la base de datos** (viene de la 4.7). Acepta.
6. **Apariencia → Temas**: activa «Sa Vall». **Plugins**: activa Polylang, Cookie Notice y Background Music Menu.
7. **Ajustes → Enlaces permanentes → Guardar**.

## Limpieza de la base de datos (phpMyAdmin)

La base de datos viene del sitio infectado. Antes de dar la web por buena:

```sql
-- Usuarios: borrar cualquier administrador que no conozcáis
SELECT ID, user_login, user_email, user_registered FROM wp_users ORDER BY user_registered DESC;

-- Dirección de la web (deben ser la vuestra)
SELECT option_name, option_value FROM wp_options WHERE option_name IN ('siteurl','home','active_plugins','template','stylesheet');

-- Código inyectado en entradas, páginas u opciones
SELECT ID, post_title FROM wp_posts WHERE post_content LIKE '%<script%' OR post_content LIKE '%eval(%';
SELECT option_name FROM wp_options WHERE option_value LIKE '%<script%' OR option_value LIKE '%eval(%' OR option_value LIKE '%base64_decode%';
```

Después: **cambiar todas las contraseñas** (usuarios de WordPress, FTP y base de datos).
