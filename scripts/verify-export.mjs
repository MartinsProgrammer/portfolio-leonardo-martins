import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve, sep } from "node:path";
import { gzipSync } from "node:zlib";

const base = "/portfolio-leonardo-martins";
const origin = "https://martinsprogrammer.github.io";
const root = resolve("out");
const slugs = ["nexo", "marcly", "nora", "civilconnect"];
const pairs = [["/", "/en/"], ...slugs.map(slug => [`/projetos/${slug}/`, `/en/projects/${slug}/`])];
const doNotPublish = /\bMANZANA\b|\+351\s*932|formsubmit\.co/i;
const attr = (tag, name) => tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1];
const file = path => {
  const relative = path.endsWith("/") ? path + "index.html" : path;
  const full = resolve(root, "." + relative);
  assert(full.startsWith(root + sep), `Unsafe path: ${relative}`);
  return full;
};
const exactLink = (html, rel, href, language) => [...html.matchAll(/<link\b[^>]*>/g)].some(([tag]) =>
  attr(tag,"rel") === rel && attr(tag,"href") === href && (!language || attr(tag,"hrefLang") === language || attr(tag,"hreflang") === language),
);

for (const pair of pairs) for (const [index, path] of pair.entries()) {
  const html = readFileSync(file(path), "utf8");
  assert.match(html, index === 0 ? /<html\b[^>]*\blang="pt-PT"/ : /<html\b[^>]*\blang="en"/, path);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, path);
  assert(exactLink(html, "canonical", origin + base + path), `canonical ${path}`);
  for (const [i, other] of pair.entries()) {
    assert(exactLink(html, "alternate", origin + base + other, i === 0 ? "pt-PT" : "en"), `hreflang ${path}`);
  }
  assert.doesNotMatch(html, doNotPublish, path);
  assert.doesNotMatch(html, /<canvas\b/, path);
  const iconPath = base + "/icon.svg";
  const icons = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) => tag).filter(tag => attr(tag,"rel") === "icon");
  assert(icons.some(tag => (attr(tag,"href") ?? "").split("?")[0] === iconPath), `Missing LM favicon on ${path}`);
  const brand = [...html.matchAll(/<img\b[^>]*>/g)].map(([tag]) => tag).find(tag => attr(tag,"class") === "brand-mark");
  assert(brand && attr(brand,"src") === iconPath && attr(brand,"alt") === "", `Invalid decorative LM logo on ${path}`);

  const cvLinks = [...html.matchAll(/<a\b[^>]*>/g)].filter(([tag]) => attr(tag,"href") === base + "/cv/Leonardo-Martins-PT.pdf");
  assert(cvLinks.length >= 1 && cvLinks.every(([tag]) => /\sdownload(?:=|\s|>)/.test(tag) && attr(tag,"hrefLang") === "pt-PT"), `Valid downloadable CV required on ${path}`);
  if (path.includes("civilconnect")) {
    assert.match(html, index === 0 ? /Projeto de estágio/ : /Internship project/);
    assert.doesNotMatch(html, /Projeto próprio|Independent project/);
  }
  // The accessible name must contain the control's visible language code.
  for (const [label, code] of [["PT: Português","PT"],["EN: English","EN"]]) {
    const anchors = [...html.matchAll(/<a\b([^>]*)>([^<]*)<\/a>/g)];
    assert(anchors.some(([, attributes, text]) => attr(attributes,"aria-label") === label && text === code), `Language label does not match the visible text on ${path}: ${code}`);
  }

  for (const [tag] of html.matchAll(/<(?:a|link|script|img)\b[^>]*>/g)) {
    const url = attr(tag,"href") ?? attr(tag,"src");
    if (!url || /^(https?:|mailto:|data:)/.test(url)) continue;
    const abs = new URL(url, origin + base + path);
    assert(abs.pathname.startsWith(base + "/"), `Missing base path: ${url} in ${path}`);
    const target = file(abs.pathname.slice(base.length));
    assert(existsSync(target), `Missing local reference: ${url} in ${path}`);
    if (abs.hash) assert(readFileSync(target,"utf8").includes(`id="${abs.hash.slice(1)}"`), `Missing anchor: ${url} in ${path}`);
  }
  const sources = [...new Set([...html.matchAll(/<script\b[^>]*>/g)].map(([tag]) => attr(tag,"src")).filter(Boolean))];
  const gzip = sources.reduce((bytes, src) => bytes + gzipSync(readFileSync(file(new URL(src, origin).pathname.slice(base.length)))).length, 0);
  assert(gzip < 200 * 1024, `Initial JavaScript budget exceeded on ${path}: ${gzip} bytes gzip`);
  console.log(`PASS ${path} · JS inicial ${(gzip / 1024).toFixed(1)} KiB gzip`);
}
const sitemap = readFileSync(file("/sitemap.xml"), "utf8");
for (const path of pairs.flat()) assert(sitemap.includes(`<loc>${origin}${base}${path}</loc>`), `Missing sitemap entry: ${path}`);
console.log("PASS sitemap: 10 URLs PT/EN");

const cv = readFileSync(file("/cv/Leonardo-Martins-PT.pdf"));
assert.equal(cv.subarray(0,5).toString(), "%PDF-");
console.log("PASS CV público: PDF local ligado em PT e EN");

const lmMark = readFileSync(file("/icon.svg"), "utf8");
assert.match(lmMark, /monograma LM/);
assert.match(lmMark, /#CEF85B/i);
console.log("PASS monograma LM: cabeçalho e favicon em todas as páginas");
