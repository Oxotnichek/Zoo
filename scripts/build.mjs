import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const files = [
  "index.html",
  "privacy.html",
  "404.html",
  "styles.css",
  "app.js",
  "products.js",
  "site.config.js",
  "leads.js",
  "checkout.js",
];

for (const file of files) {
  const from = join(root, file);
  if (!existsSync(from)) throw new Error(`Missing ${file}`);
  cpSync(from, join(dist, file));
}

cpSync(join(root, "public"), dist, { recursive: true });

// Classic hosting: module scripts stay as-is (type=module + relative imports).
let html = readFileSync(join(dist, "index.html"), "utf8");
html = html.replace('href="/styles.css"', 'href="./styles.css"');
html = html.replace('src="/app.js"', 'src="./app.js"');
html = html.replaceAll('href="/favicon.svg"', 'href="./favicon.svg"');
html = html.replaceAll('href="/site.webmanifest"', 'href="./site.webmanifest"');
html = html.replaceAll('href="/privacy.html"', 'href="./privacy.html"');
writeFileSync(join(dist, "index.html"), html);

for (const page of ["privacy.html", "404.html"]) {
  let pageHtml = readFileSync(join(dist, page), "utf8");
  pageHtml = pageHtml.replaceAll('href="/styles.css"', 'href="./styles.css"');
  pageHtml = pageHtml.replaceAll('href="/favicon.svg"', 'href="./favicon.svg"');
  pageHtml = pageHtml.replaceAll('href="/"', 'href="./"');
  pageHtml = pageHtml.replaceAll('href="/privacy.html"', 'href="./privacy.html"');
  writeFileSync(join(dist, page), pageHtml);
}

writeFileSync(
  join(dist, ".deploy-ready"),
  `built ${new Date().toISOString()}\nupload this folder to any static host\n`
);

console.log("Built -> dist/ (static, no bundler)");
