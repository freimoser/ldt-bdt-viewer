/** Gemeinsames Seitenlayout für alle Seiten. */
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Einzige Quelle für alle Rechtsangaben (Impressum, Datenschutz, Autorenangaben).
 * Herkunft: Stammdaten des Betreibers für Rechtstexte, zur Übernahme freigegeben am 15.10.2026.
 * Leere Felder bleiben leer, nichts wird ergänzt oder erfunden. Fehlen Straße oder Postleitzahl,
 * meldet scripts/check-launch.mjs einen Blocker: § 5 DDG verlangt eine ladungsfähige Anschrift.
 */
export const LEGAL = {
  operator: "Thomas Freimoser",
  companyName: "", // Betrieb als Privatperson, nicht über eine Firma
  street: "Schinkelstraße 15",
  zip: "80805",
  city: "München",
  country: "Deutschland",
  email: "91Serdar [at] gmail.com", // „[at]“ als einfacher Spamschutz (GitHub Pages verschleiert Adressen nicht)
  phone: "", // keine Pflicht (EuGH C-298/07), E-Mail genügt
  vatId: "", // nur angeben, wenn eine USt-IdNr. erteilt wurde
  responsible: "Thomas Freimoser",
  url: "https://freimoser.de/",
};

export const SITE = {
  origin: "https://freimoser.github.io",
  base: "/ldt-bdt-viewer/",
  name: "LDT & BDT Viewer",
  tagline: "Labordaten und Praxisdaten-Exporte im Browser lesen – ohne Upload",
  verification: "6pYvtFCnU7UFcQFajtMSkQ7tYMy3Z_Bt7teKiT5yKNg",
  themeColor: "#0f1419",
  author: { name: LEGAL.operator, url: LEGAL.url },
  repo: "https://github.com/freimoser/ldt-bdt-viewer",
  updated: "2026-10-08",
  updatedDe: "08.10.2026",
};

/** Autor und Herausgeber im Schema: eine Angabe für alle Seiten; sameAs verknüpft die Person mit ihrem öffentlichen Profil. */
// Angaben wie auf freimoser.de veröffentlicht (Startseite und /kontakt/, abgerufen 25.11.2026)
export const PERSON_LD = {
  "@type": "Person", "@id": "https://freimoser.de/#person", name: SITE.author.name, url: SITE.author.url,
  jobTitle: "VP Data Analytics & Automation",
  knowsAbout: ["LDT", "BDT", "GDT", "xDT", "HL7", "FHIR", "Datenformate im Gesundheitswesen"],
  sameAs: ["https://github.com/freimoser", "https://www.linkedin.com/in/thomas-freimoser/", "https://x.com/freimoser"],
};
export const url = (path = "") => SITE.origin + SITE.base + path;
export const href = (path = "") => SITE.base + path;

export function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Quellen für sichtbare Belege auf den Ratgeberseiten. */
export const Q = {
  ldt3: { t: "KBV, LDT 3 Satzbeschreibung Version 3.2.20", u: "https://update.kbv.de/ita-update/Labor/Labordatenkommunikation/EXT_ITA_VGEX_LDT%203_2_20_Gesamtdokument.pdf" },
  ldt2: { t: "KBV, Datensatzbeschreibung LDT Version 5.12 (LDT1014.01)", u: "https://wiki.gematik.de/download/attachments/76611849/KBV_ITA_VGEX_Datensatzbeschreibung_LDT.pdf?api=v2" },
  ldt2emp: { t: "KBV, Empfehlung zur Erweiterung des LDT2, Version 1.06", u: "https://update.kbv.de/ita-update/Labor/Labordatenkommunikation/KBV_ITA_VGEX_Empfehlung_bei%20LDT2.pdf" },
  faq: { t: "KBV, FAQ für Softwarehersteller zur Labordatenkommunikation, Version 1.04", u: "https://update.kbv.de/ita-update/Labor/Labordatenkommunikation/KBV_ITA_VGEX_FAQ_LDK.pdf" },
  kbvdir: { t: "KBV, Update-Verzeichnis Labordatenkommunikation", u: "https://update.kbv.de/ita-update/Labor/Labordatenkommunikation/" },
  bdt3: { t: "QMS, BDT 3.0 Satzbeschreibung Version 0.96 (archiviert)", u: "https://web.archive.org/web/20180215143723/http://www.qms-standards.de/fileadmin/Download/DOWNLOAD-PDFS/GDT_BDT/BDT-Datensatzbeschreibung_3-0_V0-96_20150301.pdf" },
  giessen: { t: "Universität Gießen, Institut für Medizinische Informatik: Beschreibung des BDT-Formats", u: "https://www.uni-giessen.de/de/fbz/fb11/institute/imi/schwerpunkte/kkk/standards/bdt" },
  gdt: { t: "QMS, GDT 2.1 (englische Fassung)", u: "https://www.qms-standards.de/files/GDT_2_1_0501_english.pdf" },
  qms: { t: "QMS, Marktgestaltung und GDT", u: "https://www.qms-standards.de/Marktgestaltung.html" },
  qmsWechsel: { t: "QMS, Update PVS-Wechselschnittstelle (Juli 2026)", u: "https://www.qms-standards.de/files/QMSArtikelPVS-Wechselschnittstelle.pdf" },
  tool: { t: "Quellenliste des LDT & BDT Viewers", u: SITE.base + "quellen/" },
  pruefpaket: { t: "KBV, Prüfpaket Labordatenkommunikation Version 1.23", u: "https://update.kbv.de/ita-update/Labor/Labordatenkommunikation/KBV_ITA_AHEX_Pruefpaket_LDK.pdf" },
  eulumdat: { t: "DIAL GmbH, LDT Editor (EULUMDAT-Dateien)", u: "https://www.dialux.com/de-DE/ldt-editor" },
  aerzteblattBdt: { t: "Deutsches Ärzteblatt: Praxissoftware – Neue Version der Behandlungsdatentransfer-Schnittstelle (27.09.2017)", u: "https://www.aerzteblatt.de/news/praxissoftware-neue-version-der-behandlungsdatentransfer-schnittstelle-9bd9a2ec-8c1f-42d0-aa14-5bd7602c453b" },
  tomedoLdt: { t: "tomedo Onlinehilfe: Labordatentransfer (LDT)", u: "https://support.tomedo.de/handbuch/tomedo/labor/labordatentransfer/" },
  cgmLdt: { t: "CGM Knowledge Base, CGM TURBOMED: LDT Labordatentransfer", u: "https://support.cgm.com/CGM_TURBOMED/Handbuch_(Version_25.4.2)/LDT_Labordatentransfer/LDT_Labordatentransfer" },
  kbvLdk: { t: "KBV, Update-Verzeichnis Labordatenkommunikation", u: "https://update.kbv.de/ita-update/Labor/Labordatenkommunikation/" },
  chromiumFileHandling: { t: "Chromium, Web App File Handling (Entwicklerdokumentation)", u: "https://github.com/chromium/chromium/blob/main/docs/webapps/file_handling.md" },
  kbvVordrucke: { t: "KBV, Erläuterungen zur Vereinbarung über Vordrucke für die vertragsärztliche Versorgung (Stand Januar 2026)", u: "https://www.kbv.de/documents/infothek/rechtsquellen/bundesmantelvertrag/anlage-02-vordruckvereinbarung/02_Erlaeuterungen.pdf" },
  filextBdt: { t: "filext.com: Dateiendung BDT", u: "https://filext.com/de/dateiendung/BDT" },
  freimoserDe: { t: "freimoser.de, Über mich und FAQ", u: "https://freimoser.de/" },
  mdnFileApi: { t: "MDN Web Docs: File API", u: "https://developer.mozilla.org/de/docs/Web/API/File_API" },
  mdnWorker: { t: "MDN Web Docs: Web Workers API", u: "https://developer.mozilla.org/de/docs/Web/API/Web_Workers_API" },
  mdnCsp: { t: "MDN Web Docs: Content-Security-Policy connect-src", u: "https://developer.mozilla.org/de/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/connect-src" },
  mdnExtensions: { t: "MDN Web Docs: Content Scripts von Browser-Erweiterungen", u: "https://developer.mozilla.org/de/docs/Mozilla/Add-ons/WebExtensions/Content_scripts" },
  ghPages: { t: "GitHub Docs: Was ist GitHub Pages?", u: "https://docs.github.com/de/pages/getting-started-with-github-pages/what-is-github-pages" },
  dsgvo: { t: "Datenschutz-Grundverordnung (EU) 2016/679, EUR-Lex", u: "https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:32016R0679" },
  stgb203: { t: "§ 203 StGB, gesetze-im-internet.de", u: "https://www.gesetze-im-internet.de/stgb/__203.html" },
  kvdt: { t: "KBV, Datensatzbeschreibung KVDT Version 6.08 (24.08.2026)", u: "https://update.kbv.de/ita-update/Abrechnung/KBV_ITA_VGEX_Datensatzbeschreibung_KVDT.pdf" },
  eulumdatFormat: { t: "Paul Bourke, ldt EULUMDAT File Format (2021)", u: "https://paulbourke.net/dataformats/ldt/" },
};

/** Sichtbarer Beleg: „Stand …, Quelle: …“ */
// Kurznamen der häufigsten Quellen für den Fließtext; der volle Titel steht im title-Attribut, im Schema und unter /quellen/
const KURZ_QUELLE = {
  ldt3: "KBV LDT 3.2.20", ldt2: "KBV LDT 5.12", bdt3: "QMS BDT 3.0 (V0.96)", faq: "KBV FAQ Labordatenkommunikation",
  kvdt: "KBV KVDT 6.08", giessen: "Uni Gießen, BDT", gdt: "QMS GDT 2.1", pruefpaket: "KBV Prüfpaket LDK",
  kbvVordrucke: "KBV, Erläuterungen zu den Vordrucken", kbvLdk: "KBV, Verzeichnis Labordatenkommunikation",
};

export function src(key, detail = "", stand = SITE.updatedDe) {
  const q = Q[key];
  // „abgerufen“ statt „Stand“: das Datum ist der Abruf der Quelle, nicht der Stand der Seite (der steht im Seitenkopf)
  return `<span class="src">(Quelle: <a href="${esc(q.u)}"${KURZ_QUELLE[key] ? ` title="${esc(q.t)}"` : ""}>${esc(KURZ_QUELLE[key] || q.t)}</a>${detail ? ", " + esc(detail) : ""}; abgerufen ${stand})</span>`;
}

const NAV = [
  ["", "Viewer"],
  ["ldt-datei-oeffnen/", "LDT öffnen"],
  ["bdt-datei-oeffnen/", "BDT öffnen"],
  ["was-ist-ldt/", "Was ist LDT?"],
  ["was-ist-bdt/", "Was ist BDT?"],
  ["feldkennungen/", "Feldkennungen"],
  ["fehler/", "Fehler"],
  ["ldt-datei-beispiel/", "Beispiele"],
  ["glossar/", "Glossar"],
];

export const GUIDES = [
  ["ldt-datei-oeffnen/", "LDT-Datei öffnen", "Schritt für Schritt, auch wenn ein Laborbefund nicht ankommt."],
  ["bdt-datei-oeffnen/", "BDT-Datei öffnen", "Export ansehen und Datenübernahme beim Wechsel der Praxissoftware."],
  ["was-ist-ldt/", "Was ist LDT?", "Labordatenträger: Zweck, Versionen, Ablauf zwischen Labor und Praxis."],
  ["was-ist-bdt/", "Was ist BDT?", "Behandlungsdatenträger: Einsatz beim Praxissoftware-Wechsel und Grenzen."],
  ["ldt-2-vs-ldt-3/", "LDT 2 vs. LDT 3", "Unterschiede, Umstellung und Vergleichstabelle."],
  ["xdt-gdt-ldt-bdt/", "xDT: GDT, LDT, BDT", "Die Formatfamilie im Überblick und das passende Tool."],
  ["feldkennungen/", "Feldkennungen", "Vollständige Referenz der Feldkennungen und Satzarten."],
  ["fehler/", "Fehler in LDT-Dateien", "Häufige Fehler, ihre Bedeutung und die Lösung."],
  ["ldt-datei-beispiel/", "LDT-Beispieldateien", "Laborbefund Zeile für Zeile erklärt, Beispiele zum Herunterladen."],
  ["bdt-datei-beispiel/", "BDT-Beispieldatei", "Praxisdaten-Export Zeile für Zeile erklärt, zum Herunterladen."],
  ["glossar/", "Glossar", "Satzart, Feldkennung, Objekt, Prüfsumme und weitere Begriffe kurz erklärt."],
  ["muster-10-laborauftrag/", "Muster 10 und 10A digital", "Laborauftrag mit LDT 3: Formularart, Abrechnung und was die KBV verlangt."],
  ["kbv-pruefmodul-testdateien/", "KBV-Prüfmodul und Testdateien", "XPM-LDK und die offiziellen LDT-3-Testdateien: wo es sie gibt und wofür."],
];

/** Dateiname des Vorschaubilds einer Seite (scripts/og-images.mjs). */
export const ogSlug = (path) => (path ? path.replace(/\/$/, "").replace(/\//g, "-") : "start");
const OG_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "src", "static", "og");
const ogImage = (p) => (!p.noindex && existsSync(join(OG_DIR, ogSlug(p.path) + ".jpg")) ? `og/${ogSlug(p.path)}.jpg` : "og-image.png");

function head(p) {
  const canonical = p.noindex ? "" : `<link rel="canonical" href="${esc(url(p.path))}">`;
  // Lange Auszüge erlauben: wichtig für Hervorhebungen und KI-Antworten, die Inhalte zitieren
  const robots = p.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1";
  const ogTitle = p.ogTitle || p.title;
  const ogDesc = p.ogDescription || p.description;
  const ld = (p.jsonld || []).map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`).join("\n");
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${canonical}
<meta name="robots" content="${robots}">
<meta name="google-site-verification" content="${SITE.verification}" />
<meta name="msvalidate.01" content="E1F30DEB311AAF5458907DB431B481AC" />
<meta name="theme-color" content="${SITE.themeColor}">
<meta name="author" content="${esc(SITE.author.name)}">
<link rel="sitemap" type="application/xml" title="Sitemap" href="${href("sitemap.xml")}">
<link rel="alternate" type="application/atom+xml" title="Neuigkeiten zu LDT, BDT und KVDT" href="${href("feed.xml")}">
<link rel="icon" href="${href("favicon.ico")}" sizes="48x48">
<link rel="icon" href="${href("favicon.svg")}" type="image/svg+xml">
<link rel="icon" href="${href("favicon-96.png")}" type="image/png" sizes="96x96">
<link rel="icon" href="${href("favicon-32.png")}" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="${href("apple-touch-icon.png")}" sizes="180x180">
<link rel="manifest" href="${href("site.webmanifest")}">
<meta property="og:type" content="${p.ogType || "website"}">
<meta property="og:locale" content="de_DE">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(ogTitle)}">
<meta property="og:description" content="${esc(ogDesc)}">
<meta property="og:url" content="${esc(url(p.path))}">
<meta property="og:image" content="${esc(url(ogImage(p)))}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogImage(p) === "og-image.png" ? "LDT & BDT Viewer – Labordaten und Praxisdaten-Exporte im Browser lesen, ohne Upload" : (p.ogTitle || p.title) + " – LDT & BDT Viewer")}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(ogTitle)}">
<meta name="twitter:description" content="${esc(ogDesc)}">
<meta name="twitter:image" content="${esc(url(ogImage(p)))}">
<link rel="stylesheet" href="${href("assets/css/styles.css")}">
${ld}
</head>`;
}

// Seiten ohne eigenen Navigationspunkt markieren ihren Bereich (aria-current="true")
const BEREICH = { "kbv-pruefmodul-testdateien/": "fehler/", "ldt-2-vs-ldt-3/": "was-ist-ldt/", "muster-10-laborauftrag/": "was-ist-ldt/", "bdt-datei-beispiel/": "ldt-datei-beispiel/" };

// Ein Kopf für alle Seiten: gleiche Breite, beim Scrollen oben fixiert, auf schmalen Bildschirmen waagerecht wischbar
function nav(path) {
  return `<header class="site-header">
<div class="site-header-inner">
<a class="site-brand" href="${href()}"${path === "" ? ' aria-current="page"' : ""}><span class="logo logo-sm" aria-hidden="true">LDT</span><span>LDT &amp; BDT Viewer</span></a>
<nav class="site-nav" aria-label="Hauptnavigation">
${NAV.filter(([p]) => p !== "").map(([p, l]) => `<a href="${href(p)}"${p === path ? ' aria-current="page"' : BEREICH[path] === p ? ' aria-current="true"' : ""}>${esc(l)}</a>`).join("\n")}
</nav>
</div>
</header>
<script>(() => {
  document.querySelector(".site-nav [aria-current]")?.scrollIntoView({ block: "nearest", inline: "center" });
  // Tatsächliche Kopfhöhe für alles, was darunter andockt (Suchleiste, Strukturbaum, Sprungmarken)
  const h = document.querySelector(".site-header"), set = () => document.documentElement.style.setProperty("--header-h", h.offsetHeight + "px");
  set(); if (window.ResizeObserver) new ResizeObserver(set).observe(h);
})();</script>`;
}

// Schwester-Tools für Praxis- und Gesundheits-IT (alle geprüft: HTTP 200 am 04.11.2026)
const TOOLS = [["gdt-viewer", "GDT Viewer"], ["hl7v2-viewer", "HL7 v2 Viewer"], ["fhir-viewer", "FHIR Viewer"], ["cda-viewer", "CDA Viewer"], ["dicom-viewer", "DICOM Viewer"], ["e-rechnung-klartext", "E-Rechnung Klartext"], ["easy-photo-editor", "Easy Photo Editor"]];

/** Gliederung der Website: eine Quelle für Footer und Inhaltsübersicht (/inhalt/). */
export const SECTIONS = [
  ["Werkzeug", ["", "feldkennungen/"]],
  ["Anleitungen", ["ldt-datei-oeffnen/", "bdt-datei-oeffnen/", "fehler/", "kbv-pruefmodul-testdateien/"]],
  ["Wissen", ["was-ist-ldt/", "was-ist-bdt/", "ldt-2-vs-ldt-3/", "muster-10-laborauftrag/", "xdt-gdt-ldt-bdt/", "glossar/", "neuigkeiten/"]],
  ["Beispieldateien", ["ldt-datei-beispiel/", "bdt-datei-beispiel/"]],
  ["Über diese Website", ["ohne-upload/", "ueber/", "quellen/", "inhalt/", "impressum/", "datenschutz/"]],
];
const LABELS = { "": "LDT & BDT Viewer", ...Object.fromEntries(GUIDES.map(([p, l]) => [p, l])), "ohne-upload/": "Ohne Upload: so funktioniert’s", "ueber/": "Über diese Website", "quellen/": "Quellen", "inhalt/": "Alle Seiten", "impressum/": "Impressum", "datenschutz/": "Datenschutz", "neuigkeiten/": "Neuigkeiten" };

function footer() {
  return `<footer class="site-footer">
<div class="site-footer-grid">
${SECTIONS.map(([name, pfade]) => `<div><h2>${esc(name)}</h2><ul>
${pfade.map((p) => `<li><a href="${href(p)}">${esc(LABELS[p])}</a></li>`).join("\n")}${name === "Über diese Website" ? `\n<li><a href="${SITE.repo}">Quellcode auf GitHub</a></li>` : ""}
</ul></div>`).join("\n")}
<div><h2>Weitere kostenlose Tools</h2><ul>
${TOOLS.map(([p, l]) => `<li><a href="https://freimoser.github.io/${p}/">${esc(l)}</a></li>`).join("\n")}
<li><a href="https://freimoser.de/">Über den Entwickler</a></li>
</ul></div>
</div>
<p class="site-footer-note">Kein Medizinprodukt · <a href="${href("ohne-upload/")}">Dateien bleiben in Ihrem Browser</a> · keine Cookies, kein Tracking, kein Upload · <a href="${href("ohne-upload/#warnung")}">zum Testen keine echten Patientendaten</a></p>
</footer>`;
}

// Hinweisleiste unter dem Kopf jeder Seite: wie die Datei lokal bleibt und dass zum Testen keine echten Patientendaten gehören
function trustStrip(path) {
  if (path === "ohne-upload/") return "";
  return `<aside class="trust-strip" aria-label="Datenschutz-Hinweis"><p><span class="trust-ok"><span class="dot" aria-hidden="true"></span><a href="${href("ohne-upload/")}">Ihre Datei verlässt Ihren Browser nicht – so funktioniert’s</a></span><span class="trust-warn">Zum Testen bitte keine echten Patientendaten</span></p></aside>`;
}

export function breadcrumbHtml(items) {
  return `<nav class="breadcrumb" aria-label="Brotkrumen"><ol>
${items.map(([name, path], i) => (i === items.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${href(path)}">${esc(name)}</a></li>`)).join("\n")}
</ol></nav>`;
}

export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(path) })),
  };
}

export function faqHtml(faq) {
  return `<section class="faq" aria-labelledby="faq"><h2 id="faq">Häufige Fragen</h2>
${faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${f.a}</p></details>`).join("\n")}
</section>`;
}

export function faqLd(faq) {
  const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: strip(f.a) } })),
  };
}

export function relatedHtml(paths) {
  const items = GUIDES.filter(([p]) => paths.includes(p));
  return `<section class="related" aria-labelledby="weiterlesen"><h2 id="weiterlesen">Weiterlesen</h2>
<div class="card-grid">
${items.map(([p, l, d]) => `<a class="card-link" href="${href(p)}"><h3>${esc(l)}</h3><p>${esc(d)}</p></a>`).join("\n")}
</div></section>`;
}

export function ctaHtml(title = "Datei jetzt ansehen", text = "Öffnen Sie Ihre LDT- oder BDT-Datei im Viewer. Die Datei bleibt auf Ihrem Rechner.") {
  return `<div class="cta-box"><p><strong>${esc(title)}</strong>${esc(text)}</p><a class="btn btn-primary btn-lg" href="${href()}">Zum LDT &amp; BDT Viewer</a><p class="cta-note"><a href="${href("ohne-upload/")}">Wie die Datei im Browser bleibt</a> · zum Ausprobieren bitte <a href="${href("ldt-datei-beispiel/")}">Beispieldateien</a> statt echter Patientendaten</p></div>`;
}

export function page(p) {
  return `<!DOCTYPE html>
<html lang="de" data-base="${SITE.base}">
${head(p)}
<body>
<a class="skip-link" href="#inhalt">Zum Inhalt springen</a>
${nav(p.path)}
${trustStrip(p.path)}
<div class="page ${p.pageClass || "page-content"}">
${p.body}
${footer()}
</div>
${p.after || ""}
</body>
</html>
`;
}

/** Kopf einer Inhaltsseite: Brotkrumen, H1, direkte Antwort im ersten Satz, Stand. */
export function heroHtml({ crumbs, h1, lead, minutes, stand = SITE.updatedDe }) {
  return `${breadcrumbHtml(crumbs)}
<header class="hero-article">
<h1>${esc(h1)}</h1>
<p class="lead">${lead}</p>
<p class="meta-line">Stand: ${stand}${minutes ? ` · Lesedauer ca. ${minutes} Minuten` : ""} · von <a href="${SITE.author.url}">${esc(SITE.author.name)}</a></p>
</header>`;
}

// published: erste Veröffentlichung (Standard: Start der Website), updated: letzte inhaltliche Änderung
export function articleLd({ headline, description, path, updated = SITE.updated, published = SITE.updated, image }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    inLanguage: "de-DE",
    datePublished: published < updated ? published : updated,
    dateModified: updated,
    author: PERSON_LD,
    publisher: PERSON_LD,
    mainEntityOfPage: url(path),
    image: image ? [url(image), url(ogImage({ path }))] : url(ogImage({ path })),
  };
}

export function howToLd({ name, description, steps, path, image, updated }) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    inLanguage: "de-DE",
    ...(image ? { image: url(image) } : {}),
    ...(updated ? { dateModified: updated } : {}),
    tool: [{ "@type": "HowToTool", name: "LDT & BDT Viewer (kostenlos, im Browser)" }],
    step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text, url: url(path) + "#schritt-" + (i + 1) })),
  };
}

/** Bildschirmfoto mit Bildunterschrift (Dateien aus scripts/screenshots.mjs, 1038 × 1100 px). */
export function figureHtml(file, alt, caption, width = 1038, height = 1100) {
  return `<figure class="shot"><img src="${href("bilder/" + file)}" alt="${esc(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`;
}

/** Schritt-Liste für Anleitungen, passend zu howToLd. */
export function stepsHtml(steps) {
  return `<ol class="steps">
${steps.map((s, i) => `<li id="schritt-${i + 1}"><h3>${esc(s.name)}</h3><p>${s.html || esc(s.text)}</p></li>`).join("\n")}
</ol>`;
}
