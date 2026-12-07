// Vytvoří firemní verzi kalkulačky (firma/index.html) z verze pro zákazníky (index.html).
// Firemní verze je stejná stránka, jen má na <html> atribut data-firma, podle kterého
// ukáže pole „Cena za 1 řez“ a cenu za řezy celkem. Ručně se upravuje jen index.html.
//
//   node kalkulacka-trubek/make-firma.js           vytvoří / přepíše firma/index.html
//   node kalkulacka-trubek/make-firma.js --check   jen ověří, že je firma/index.html aktuální
"use strict";
const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "index.html");
const OUT = path.join(__dirname, "firma", "index.html");

function replaceOnce(s, from, to) {
  const n = s.split(from).length - 1;
  if (n !== 1) throw new Error("V index.html se má „" + from + "“ vyskytovat právě jednou, je tam " + n + "×.");
  return s.replace(from, to);
}

function build(src) {
  let s = src;
  s = replaceOnce(s, '<html lang="cs">', '<html lang="cs" data-firma>');
  s = replaceOnce(s, "<title>Řezání trubek na míru</title>",
    '<title>Řezání trubek – interní kalkulace</title>\n<meta name="robots" content="noindex, nofollow">');
  return s;
}

const out = build(fs.readFileSync(SRC, "utf8"));
if (process.argv.includes("--check")) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  if (cur !== out) {
    console.error("firma/index.html neodpovídá index.html – spusť: node kalkulacka-trubek/make-firma.js");
    process.exit(1);
  }
  console.log("firma/index.html je aktuální");
} else {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, out);
  console.log("zapsáno " + path.relative(process.cwd(), OUT));
}

