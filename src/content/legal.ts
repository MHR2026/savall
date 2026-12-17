// Aviso legal, privacidad y cookies (HTML por idioma). Los datos del titular vienen de `company`.
import { company } from '../i18n/ui';

const titular = `${company.owner.name} · CIF ${company.owner.cif}<br />Establiment / Establecimiento / Property: ${company.name}, ${company.address.join(', ')}<br />Tel. ${company.phone.label} · <a href="mailto:${company.email}">${company.email}</a>`;
const mail = `<a href="mailto:${company.email}">${company.email}</a>`;
const aepd = '<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>';
const gcookies = 'https://policies.google.com/technologies/cookies';

export const legal = {
  ca: `
<h2>Avís legal</h2>
<p>Aquesta web és propietat de:</p>
<p>${titular}</p>
<h2>Privacitat</h2>
<p><strong>Quines dades tractam i per a què:</strong> les que ens envies amb el formulari de contacte (nom, correu, telèfon, dates i missatge) o per correu i telèfon, només per respondre la teva consulta i gestionar la teva reserva.</p>
<p><strong>Legitimació:</strong> el teu consentiment en enviar el formulari i, si escau, la reserva.</p>
<p><strong>Conservació:</strong> el temps necessari per atendre la consulta i complir les obligacions legals.</p>
<p><strong>Destinataris:</strong> no cedim dades a tercers, excepte per obligació legal o als proveïdors necessaris (allotjament web i correu).</p>
<p><strong>Drets:</strong> pots exercir els drets d'accés, rectificació, supressió, oposició, limitació i portabilitat escrivint a ${mail}. També pots reclamar davant l'Agència Espanyola de Protecció de Dades (${aepd}).</p>
<h2>Galetes</h2>
<p>Aquesta web no fa servir galetes pròpies ni d'anàlisi. El mapa de la pàgina «Com arribar» és de Google Maps i només es carrega si pitges «Veure el mapa»; llavors Google pot instal·lar les seves galetes, segons la seva <a href="${gcookies}" target="_blank" rel="noopener">política de galetes</a>.</p>`,
  es: `
<h2>Aviso legal</h2>
<p>Esta web es propiedad de:</p>
<p>${titular}</p>
<h2>Privacidad</h2>
<p><strong>Qué datos tratamos y para qué:</strong> los que nos envías con el formulario de contacto (nombre, email, teléfono, fechas y mensaje) o por email y teléfono, solo para responder a tu consulta y gestionar tu reserva.</p>
<p><strong>Legitimación:</strong> tu consentimiento al enviar el formulario y, en su caso, la reserva.</p>
<p><strong>Conservación:</strong> el tiempo necesario para atender la consulta y cumplir las obligaciones legales.</p>
<p><strong>Destinatarios:</strong> no cedemos datos a terceros, salvo obligación legal o a los proveedores necesarios (alojamiento web y correo).</p>
<p><strong>Derechos:</strong> puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${mail}. También puedes reclamar ante la Agencia Española de Protección de Datos (${aepd}).</p>
<h2>Cookies</h2>
<p>Esta web no usa cookies propias ni de análisis. El mapa de la página «Cómo llegar» es de Google Maps y solo se carga si pulsas «Ver el mapa»; entonces Google puede instalar sus cookies, según su <a href="${gcookies}" target="_blank" rel="noopener">política de cookies</a>.</p>`,
  en: `
<h2>Legal notice</h2>
<p>This website is owned by:</p>
<p>${titular}</p>
<h2>Privacy</h2>
<p><strong>What data we process and why:</strong> the details you send through the contact form (name, email, phone, dates and message) or by email and phone, only to answer your enquiry and manage your booking.</p>
<p><strong>Legal basis:</strong> your consent when sending the form and, where applicable, the booking.</p>
<p><strong>Retention:</strong> as long as needed to deal with your enquiry and meet our legal obligations.</p>
<p><strong>Recipients:</strong> we do not share data with third parties, except where required by law or with the providers we need (web hosting and email).</p>
<p><strong>Your rights:</strong> you can exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to ${mail}. You may also complain to the Spanish Data Protection Agency (${aepd}).</p>
<h2>Cookies</h2>
<p>This website does not use its own cookies or analytics cookies. The map on the “Getting here” page is provided by Google Maps and only loads if you click “Show map”; Google may then set its own cookies, under its <a href="${gcookies}" target="_blank" rel="noopener">cookie policy</a>.</p>`,
  de: `
<h2>Impressum</h2>
<p>Diese Website gehört:</p>
<p>${titular}</p>
<h2>Datenschutz</h2>
<p><strong>Welche Daten wir verarbeiten und wozu:</strong> die Angaben aus dem Kontaktformular (Name, E-Mail, Telefon, Reisedaten und Nachricht) oder per E-Mail und Telefon – nur, um Ihre Anfrage zu beantworten und Ihre Buchung zu bearbeiten.</p>
<p><strong>Rechtsgrundlage:</strong> Ihre Einwilligung beim Absenden des Formulars und gegebenenfalls die Buchung.</p>
<p><strong>Speicherdauer:</strong> so lange, wie es für Ihre Anfrage und unsere gesetzlichen Pflichten nötig ist.</p>
<p><strong>Empfänger:</strong> Wir geben keine Daten an Dritte weiter, außer bei gesetzlicher Verpflichtung oder an nötige Dienstleister (Webhosting und E-Mail).</p>
<p><strong>Ihre Rechte:</strong> Auskunft, Berichtigung, Löschung, Widerspruch, Einschränkung und Datenübertragbarkeit per E-Mail an ${mail}. Sie können sich auch bei der spanischen Datenschutzbehörde beschweren (${aepd}).</p>
<h2>Cookies</h2>
<p>Diese Website verwendet keine eigenen Cookies und keine Analyse-Cookies. Die Karte auf der Seite „Anfahrt“ stammt von Google Maps und wird nur geladen, wenn Sie auf „Karte anzeigen“ klicken; dann kann Google eigene Cookies setzen, gemäß seiner <a href="${gcookies}" target="_blank" rel="noopener">Cookie-Richtlinie</a>.</p>`,
};
