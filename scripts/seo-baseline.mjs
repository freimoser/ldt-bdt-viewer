/**
 * SEO-Momentaufnahme des Builds: hält je Seite die prüfrelevanten Werte fest und vergleicht mit dem letzten Stand.
 *   node scripts/build.mjs && node scripts/seo-baseline.mjs            # vergleichen
 *   node scripts/build.mjs && node scripts/seo-baseline.mjs --speichern # neuen Stand ablegen
 * So zeigt das nächste Audit Rückschritte (Titel weg, Schema verloren, Bilder entfernt) ohne Handarbeit.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist"), datei = join(root, "audit", "seo-baseline.json");
const plain = (s) => s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();

const seiten = {};
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (n !== "index.html") continue;
    const html = readFileSync(p, "utf8"), pfad = "/" + relative(dist, dirname(p)).split("\\").join("/");
    const main = (html.match(/<main[\s\S]*?<\/main>/) || [""])[0];
    seiten[pfad.replace(/\/?$/, "/")] = {
      title: plain((html.match(/<title>([^<]*)/) || [, ""])[1]),
      description: (html.match(/<meta name="description" content="([^"]*)"/) || [, ""])[1],
      canonical: (html.match(/<link rel="canonical" href="([^"]*)"/) || [, ""])[1],
      noindex: /<meta name="robots" content="noindex/.test(html),
      h1: plain((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ""])[1]),
      h2: (main.match(/<h2[\s>]/g) || []).length,
      woerter: plain(main.replace(/<script[\s\S]*?<\/script>/g, "")).split(" ").length,
      bilder: (main.match(/<img /g) || []).length,
      bilderOhneAlt: (main.match(/<img (?![^>]*alt="[^"]+")[^>]*>/g) || []).length,
      interneLinks: new Set([...main.matchAll(/href="(\/ldt-bdt-viewer\/[^"#]*)/g)].map((m) => m[1])).size,
      schema: [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])["@type"]).flat().sort(),
      faq: (main.match(/<details>/g) || []).length,
      csp: /http-equiv="Content-Security-Policy"/.test(html),
    };
  }
})(dist);

if (process.argv.includes("--speichern") || !existsSync(datei)) {
  writeFileSync(datei, JSON.stringify({ stand: new Date().toISOString().slice(0, 10), seiten }, null, 2) + "\n");
  console.log(`Stand gespeichert: ${Object.keys(seiten).length} Seiten → audit/seo-baseline.json`);
  process.exit(0);
}

const alt = JSON.parse(readFileSync(datei, "utf8"));
const rueck = [], neu = [];
for (const [p, a] of Object.entries(alt.seiten)) {
  const b = seiten[p];
  if (!b) { rueck.push(`${p}: Seite fehlt`); continue; }
  for (const k of ["title", "description", "canonical", "h1"]) if (a[k] !== b[k]) neu.push(`${p}: ${k} geändert: „${a[k]}“ → „${b[k]}“`);
  if (!a.noindex && b.noindex) rueck.push(`${p}: jetzt noindex`);
  for (const k of ["bilder", "interneLinks", "faq", "h2"]) if (b[k] < a[k]) rueck.push(`${p}: ${k} ${a[k]} → ${b[k]}`);
  if (b.woerter < a.woerter * 0.8) rueck.push(`${p}: Text um mehr als 20 % kürzer (${a.woerter} → ${b.woerter} Wörter)`);
  if (b.bilderOhneAlt > a.bilderOhneAlt) rueck.push(`${p}: Bilder ohne Alternativtext ${a.bilderOhneAlt} → ${b.bilderOhneAlt}`);
  const fehlt = a.schema.filter((t) => !b.schema.includes(t));
  if (fehlt.length) rueck.push(`${p}: strukturierte Daten verloren: ${fehlt.join(", ")}`);
  if (a.csp && !b.csp) rueck.push(`${p}: Content Security Policy fehlt`);
}
for (const p of Object.keys(seiten)) if (!alt.seiten[p]) neu.push(`${p}: neue Seite`);
console.log(`Vergleich mit Stand ${alt.stand}`);
for (const z of neu) console.log("  · " + z);
for (const z of rueck) console.log("  ✖ " + z);
console.log(rueck.length ? `${rueck.length} Rückschritte.` : "✔ Keine Rückschritte.");
process.exit(rueck.length ? 1 : 0);
