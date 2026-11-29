import { figureHtml, href, heroHtml, breadcrumbLd, articleLd, faqHtml, faqLd, relatedHtml, ctaHtml, src as srcAt, SITE } from "../lib/layout.mjs";

// Wie der Viewer Dateien nur lokal verarbeitet und warum trotzdem keine echten Patientendaten zum Testen gehören.
// Technische Aussagen: gegen den Quellcode geprüft (app.js, engine.js, worker.js, sw.template.js, build.mjs) am 29.11.2026.
const path = "ohne-upload/";
const crumbs = [["LDT & BDT Viewer", ""], ["Ohne Upload", path]];
const title = "Ohne Upload: So bleibt Ihre Datei im Browser";
const description = "Wie der LDT & BDT Viewer Dateien nur im Browser liest, wie Sie das selbst prüfen und warum zum Testen trotzdem keine echten Patientendaten gehören.";
const h1 = "Ohne Upload: So bleibt Ihre Datei im Browser";
const UPDATED = "2026-11-29";
const STAND = "29.11.2026";
const src = (k, d) => srcAt(k, d, STAND);

// Die ausgelieferte Regel steht so im Kopf jeder Seite; der Build ergänzt nur die Prüfsummen der eigenen Inline-Skripte.
const CSP = `default-src 'none'; script-src 'self' 'sha256-…'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'`;

const faq = [
  {
    q: "Wird meine LDT- oder BDT-Datei hochgeladen?",
    a: `Nein. Der Browser liest die Datei mit der File API in den Arbeitsspeicher, die Auswertung läuft in einem Web Worker auf Ihrem Gerät. ${src("mdnFileApi")} Die Website hat keinen Server, der Dateien annehmen könnte, und eine Sicherheitsregel im Seitenkopf verbietet Verbindungen zu fremden Adressen.`,
  },
  {
    q: "Darf ich echte Patientendaten zum Ausprobieren verwenden?",
    a: `Bitte nicht. Gesundheitsdaten stehen unter dem besonderen Schutz von Art. 9 DSGVO, und für einen Test genügen erfundene Daten (Datenminimierung, Art. 5 Abs. 1 lit. c DSGVO). ${src("dsgvo")} Nutzen Sie die <a href="${href("ldt-datei-beispiel/")}">Beispieldateien</a>.`,
  },
  {
    q: "Funktioniert der Viewer ohne Internet?",
    a: "Ja. Nach dem ersten Besuch speichert der Browser die Programmdateien der Website, nicht Ihre Dateien. Danach können Sie das Internet trennen und Dateien weiter öffnen. Das ist zugleich der einfachste Beweis, dass nichts übertragen wird.",
  },
  {
    q: "Was bleibt nach dem Schließen des Tabs gespeichert?",
    a: "Nichts von Ihrer Datei. Der Viewer schreibt sie nicht in Cookies, Local Storage oder IndexedDB. Mit dem Tab gibt der Browser den Arbeitsspeicher frei. Gespeicherte Exporte liegen dort, wo Sie sie selbst ablegen.",
  },
  {
    q: "Kann ich den Viewer im Praxisalltag mit echten Befunden nutzen?",
    a: `Technisch verlässt die Datei Ihr Gerät nicht. Ob ein Werkzeug im Praxisbetrieb eingesetzt wird, entscheidet aber die Praxis als Verantwortliche, am besten mit ihrem Datenschutzbeauftragten. Diese Seite ist keine Rechtsberatung.`,
  },
];

const body = `<main id="inhalt">
${heroHtml({
  crumbs,
  h1,
  lead: `<strong>Der LDT &amp; BDT Viewer lädt Ihre Datei nicht hoch.</strong> Ihr Browser liest sie selbst, wertet sie auf Ihrem Gerät aus und zeigt das Ergebnis an; es gibt keinen Server, der sie empfangen könnte. Diese Seite erklärt, wie das technisch funktioniert, wie Sie es in zwei Minuten selbst prüfen und warum Sie zum Ausprobieren trotzdem <strong>keine echten Patientendaten</strong> verwenden sollten.`,
  stand: STAND,
  minutes: 5,
})}
<div class="prose">
<div class="callout callout-warn" id="warnung"><span class="callout-title">Zum Testen bitte keine echten Patientendaten</span>
<p>Auch wenn nichts hochgeladen wird: Sie müssten einer fremden Website vertrauen, deren Code Sie nicht selbst kontrollieren. Laborbefunde und Praxisdaten sind Gesundheitsdaten; ihre Verarbeitung ist nur in engen Ausnahmen erlaubt (Art. 9 DSGVO), und Ärztinnen, Ärzte und ihr Praxisteam unterliegen der Schweigepflicht (§ 203 StGB). Zum Ausprobieren gibt es <a href="${href("ldt-datei-beispiel/")}">LDT-</a> und <a href="${href("bdt-datei-beispiel/")}">BDT-Beispieldateien</a> mit erfundenen Personen. <a href="#rechtliches">Mehr zu den rechtlichen Hintergründen</a></p></div>

<h2 id="technik">So funktioniert es technisch</h2>
${figureHtml("ohne-upload-ablauf.svg", "Ablaufdiagramm: Auf Ihrem Gerät liest der Browser-Tab die LDT- oder BDT-Datei per File API, ein Web Worker wertet sie aus, Anzeige und Exporte entstehen lokal. Vom Webserver GitHub Pages kommen nur Programmdateien. Verbindungen zu fremden Servern blockiert die Content Security Policy.", "Was wohin fließt: Die Datei bleibt innerhalb des grün umrandeten Geräts; vom Server kommen nur Programmdateien, fremde Server sind gesperrt.", 960, 520)}
<ol class="steps">
<li><strong>Datei auswählen:</strong> Wenn Sie eine Datei ins Feld ziehen oder „Datei wählen“ klicken, gibt der Browser der Seite Zugriff auf genau diese Datei. Die Seite liest sie mit der File API als Bytes in den Arbeitsspeicher, ohne sie irgendwohin zu senden. ${src("mdnFileApi")}</li>
<li><strong>Auswerten im Web Worker:</strong> Erkennung von Format, Version und Zeichensatz, Prüfregeln und Anonymisierung laufen in einem Web Worker, einem Hintergrundprozess desselben Browser-Tabs. Seite und Worker tauschen die Daten per <code>postMessage</code> innerhalb des Browsers aus. ${src("mdnWorker")}</li>
<li><strong>Kein Server, der etwas annimmt:</strong> Die Website liegt bei GitHub Pages, einem Hosting für statische Websites. Dort liegen nur fertige HTML-, CSS- und JavaScript-Dateien; es gibt kein Programm, das hochgeladene Dateien entgegennehmen oder speichern könnte. ${src("ghPages")}</li>
<li><strong>Sicherheitsregel im Seitenkopf:</strong> Jede Seite bringt eine Content Security Policy mit. Sie erlaubt Verbindungen nur zur eigenen Adresse (<code>connect-src 'self'</code>), verbietet das Absenden von Formularen (<code>form-action 'none'</code>) und führt nur Skripte dieser Website aus. Selbst ein eingeschleuster Befehl, Daten an einen fremden Server zu senden, würde vom Browser blockiert. ${src("mdnCsp")}</li>
<li><strong>Ergebnisse und Exporte entstehen lokal:</strong> CSV, JSON, die anonymisierte Kopie und ein eingebettetes PDF erzeugt der Browser als Download aus dem Arbeitsspeicher. Auch dabei wird nichts übertragen.</li>
<li><strong>Nach dem Schließen ist alles weg:</strong> Der Viewer speichert Ihre Datei weder in Cookies noch im Local Storage oder in IndexedDB. Der Offline-Speicher des Browsers enthält nur die öffentlichen Programmdateien (<a href="${href("datenschutz/#speicherung")}">Datenschutz, Abschnitt Speicherung</a>).</li>
</ol>
<p>Die vollständige Regel, wie sie im Kopf jeder Seite steht (die Prüfsummen der eigenen Skripte sind hier gekürzt):</p>
<pre tabindex="0" aria-label="Content Security Policy dieser Website"><code>${CSP}</code></pre>
<p>Vom Internet lädt der Viewer nur Dateien der eigenen Adresse nach: die Feldtabelle <code>felder.json</code>, auf Klick die Beispieldateien und die Programmdateien für den Offline-Betrieb. Alle diese Abrufe sind Leseanfragen ohne Inhalte Ihrer Datei.</p>

<h2 id="selbst-pruefen">So prüfen Sie es selbst</h2>
<ol>
<li><strong>Offline-Test:</strong> Den <a href="${href()}">Viewer</a> einmal laden, dann das Internet trennen (WLAN aus, Kabel ziehen). Eine Datei öffnet sich weiterhin vollständig.</li>
<li><strong>Netzwerk mitlesen:</strong> Die Entwicklerwerkzeuge öffnen (F12, Reiter „Netzwerk“) und eine Datei öffnen. Es erscheint keine Anfrage, die Ihre Datei überträgt; es gibt keine POST-Anfragen.</li>
<li><strong>Regel ansehen:</strong> Den Seitenquelltext öffnen (Strg+U bzw. Cmd+Option+U). Ganz oben steht die Content Security Policy aus dem Abschnitt oben.</li>
<li><strong>Code lesen:</strong> Der gesamte Quellcode und die Veröffentlichung jeder Version sind offen: <a href="${SITE.repo}">github.com/freimoser/ldt-bdt-viewer</a>.</li>
</ol>
<p>Vor jeder Veröffentlichung prüft zusätzlich ein automatischer Browser-Test: Er öffnet eine Testdatei mit einem eindeutigen Kennwort, zeichnet alle Netzwerkanfragen auf und bricht die Veröffentlichung ab, sobald eine Anfrage an eine fremde Adresse geht, Daten sendet oder das Kennwort enthält. Er prüft auch, dass der Browser einen Sendeversuch an eine fremde Adresse tatsächlich blockiert (<a href="${href("ueber/#pruefung")}">wie vor jeder Veröffentlichung geprüft wird</a>).</p>

<h2 id="grenzen">Was die Technik nicht ausschließen kann</h2>
<ul>
<li><strong>Vertrauen in den Betreiber:</strong> Die Sicherheitsregel kommt mit der Website. Wer die Website ändern kann, kann auch die Regel ändern. Der offene Quellcode macht Änderungen sichtbar, verhindert sie aber nicht.</li>
<li><strong>Browser-Erweiterungen:</strong> Erweiterungen mit Zugriff auf Webseiten können deren Inhalt lesen und verändern, unabhängig von der Website. ${src("mdnExtensions")} Für vertrauliche Daten ein Browserprofil ohne Erweiterungen verwenden.</li>
<li><strong>Ihr eigenes Gerät:</strong> Was Sie speichern, drucken oder kopieren, liegt danach auf Ihrem Gerät, in der Zwischenablage oder im Download-Ordner.</li>
</ul>

<h2 id="rechtliches">Warum keine echten Patientendaten zum Testen</h2>
<p>Ob eine Datei technisch das Gerät verlässt, ist nur die eine Frage. Die andere ist, ob Sie Patientendaten für einen Test überhaupt verwenden dürfen. Die wichtigsten Vorschriften:</p>
<ul>
<li><strong>Gesundheitsdaten sind besonders geschützt:</strong> Ihre Verarbeitung ist nach Art. 9 Abs. 1 DSGVO grundsätzlich untersagt. Eine der Ausnahmen ist die Verarbeitung für Diagnostik, Versorgung und Behandlung (Art. 9 Abs. 2 lit. h), durch oder unter der Verantwortung von Personen, die einem Berufsgeheimnis unterliegen (Art. 9 Abs. 3). ${src("dsgvo", "Art. 9")} Ein Website-Test ist keine Behandlung.</li>
<li><strong>Zweckbindung:</strong> Personenbezogene Daten dürfen nur für festgelegte Zwecke erhoben und nicht in einer damit unvereinbaren Weise weiterverarbeitet werden. ${src("dsgvo", "Art. 5 Abs. 1 lit. b")}</li>
<li><strong>Datenminimierung:</strong> Daten müssen auf das für den Zweck notwendige Maß beschränkt sein. ${src("dsgvo", "Art. 5 Abs. 1 lit. c")} Um eine Website auszuprobieren, sind keine echten Daten notwendig.</li>
<li><strong>Schweigepflicht:</strong> Wer als Ärztin, Arzt oder Angehöriger eines anderen Heilberufs ein fremdes Geheimnis unbefugt offenbart, wird mit Freiheitsstrafe bis zu einem Jahr oder mit Geldstrafe bestraft; das gilt auch für mitwirkende Personen wie das Praxisteam. ${src("stgb203", "Abs. 1 und 4")} Würde eine Datei doch übertragen, etwa weil eine Website manipuliert wurde, könnte genau das vorliegen.</li>
</ul>
<p>Deshalb: Zum Kennenlernen die <a href="${href("ldt-datei-beispiel/")}">Beispieldateien</a> nehmen. Wenn Sie einen Fehler in einer echten Datei melden möchten, erzeugt die Funktion „Anonymisieren“ im Viewer eine Kopie ohne Namen, Geburtsdaten, Anschriften und Anhänge; prüfen Sie die Kopie vor dem Weitergeben trotzdem selbst. Ob und wie ein Werkzeug im Praxisbetrieb eingesetzt wird, entscheidet die Praxis als Verantwortliche, am besten gemeinsam mit ihrem Datenschutzbeauftragten. Diese Seite ist keine Rechtsberatung.</p>
</div>
${faqHtml(faq)}
${ctaHtml("Mit einer Beispieldatei ausprobieren", "Im Viewer unter „Beispiel ausprobieren“ eine Datei mit erfundenen Daten öffnen. Auch sie bleibt in Ihrem Browser.")}
${relatedHtml(["ldt-datei-beispiel/", "bdt-datei-beispiel/", "ldt-datei-oeffnen/", "fehler/"])}
</main>`;

export default {
  path,
  title,
  description,
  ogType: "article",
  lastmod: UPDATED,
  jsonld: [articleLd({ headline: h1, description, path, updated: UPDATED, published: UPDATED }), faqLd(faq), breadcrumbLd(crumbs)],
  body,
  minInternalLinks: 3,
  llms: "Wie der Viewer Dateien nur lokal verarbeitet (File API, Web Worker, statisches Hosting ohne Server, Content Security Policy mit connect-src 'self' und form-action 'none', lokale Exporte), wie man das selbst prüft (offline, Netzwerk-Reiter, Quelltext, Quellcode, automatischer Netzwerktest), Grenzen (Vertrauen in den Betreiber, Browser-Erweiterungen) und warum zum Testen keine echten Patientendaten verwendet werden sollten (Art. 9, Art. 5 Abs. 1 lit. b und c DSGVO, § 203 StGB).",
};
