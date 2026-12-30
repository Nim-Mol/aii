// Builds a single self-contained HTML preview of the site from the REAL running app,
// so the design can be reviewed as a claude.ai artifact (no server needed).
//   npm run build && npx next start -p 3100   (in another shell)
//   npm run preview:html                       -> preview/index.html
// Pages are server-rendered snapshots; a small vanilla script re-creates the client
// behaviour (reading options, menu, article filter, contact form) and routes on #hash.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const BASE = process.env.PREVIEW_BASE || "http://localhost:3100";
const get = async (path) => {
  const r = await fetch(BASE + path);
  if (!r.ok) throw new Error(`${path}: ${r.status}`);
  return r.text();
};
const pick = (html, re, what) => {
  const m = html.match(re);
  if (!m) throw new Error("could not find " + what);
  return m[1] ?? m[0];
};
const seed = (f) => JSON.parse(readFileSync(new URL(`../db/seed/${f}`, import.meta.url)));
const packages = seed("packages.json");
const articles = seed("articles.json");

// route id -> server path
const routes = [
  ["home", "/"],
  ["services", "/services"],
  ["articles", "/articles"],
  ["contact", "/contact"],
  ["accessibility", "/accessibility"],
  ...packages.map((p) => [`service-${p.slug}`, `/services/${p.slug}`]),
  ...articles.map((a) => [`article-${a.slug}`, `/articles/${a.slug}`]),
];
const pages = await Promise.all(routes.map(([, path]) => get(path)));
const home = pages[0];

const cssHrefs = [...home.matchAll(/<link rel="stylesheet" href="([^"]+\.css)"/g)].map((m) => m[1]);
let css = (await Promise.all(cssHrefs.map(get))).join("\n");
css = css.replace(/@font-face\s*{[^}]*}/g, ""); // Google Fonts serves the same families

const htmlClass = pick(home, /<html[^>]*class="([^"]*)"/, "html class");
const header = pick(home, /<header[\s\S]*?<\/header>/, "header");
const footer = pick(home, /<footer[\s\S]*?<\/footer>/, "footer");
const main = (html) => pick(html, /<main id="main"[^>]*>([\s\S]*?)<\/main>/, "main");

const toHash = (href) => {
  const u = new URL(href.replace(/&amp;/g, "&"), "http://x");
  const path = u.pathname.replace(/\/$/, "") || "/";
  if (u.hash) return u.hash; // in-page anchors such as /services#staff or /#approach
  if (path === "/") return "#home";
  let m;
  if ((m = path.match(/^\/services\/(.+)/))) return `#service-${m[1]}`;
  if ((m = path.match(/^\/articles\/(.+)/))) return `#article-${m[1]}`;
  if (path === "/articles" && u.searchParams.get("topic")) return `#topic-${u.searchParams.get("topic")}`;
  if (path === "/contact" && u.searchParams.get("package")) return `#contact-${u.searchParams.get("package")}`;
  return "#" + path.slice(1);
};
const clean = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/href="(\/[^"]*)"/g, (_, h) => `href="${toHash(h)}"`);

const body = routes.map(([id], i) => `<section class="route" data-route="${id}" hidden>${clean(main(pages[i]))}</section>`).join("\n");

const out = `<!DOCTYPE html>
<html lang="en" class="${htmlClass}" data-size="0" data-contrast="normal" data-readable="off" data-motion="on">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Within Reach site preview</title>
<meta name="claude:search" content="A clickable design preview of Within Reach, a B2B website for a service that trains disability and care organisations on sexual wellbeing, intimacy aids and consent. Browse services, read articles, try the reading options and the contact form. Clean white, teal and berry design built for accessibility.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&family=Lexend:wght@100..900&display=swap">
<style>${css}
[hidden]{display:none!important}
.preview-note{position:fixed;left:12px;bottom:12px;z-index:90;font-size:13px;padding:6px 12px;border-radius:99px;background:#1a1d21;color:#fff}
</style>
</head>
<body>
<a href="#main" class="skip">Skip to main content</a>
${clean(header)}
<main id="main" tabindex="-1">
${body}
</main>
${clean(footer)}
<p class="preview-note">Design preview with sample content</p>
<script>
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const TOPICS = ${JSON.stringify({ toys: "Aids and equipment", support: "Support practice", health: "Health and the body", rights: "Rights and consent" })};

/* routing */
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || "home";
  if (h === "main") return;
  let id = h, extra = null;
  if (h.startsWith("topic-")) { id = "articles"; extra = h.slice(6); }
  else if (h.startsWith("contact-")) { id = "contact"; extra = h.slice(8); }
  let target = $('[data-route="' + id + '"]'), anchor = null;
  if (!target) { anchor = document.getElementById(h); target = anchor?.closest(".route") || $('[data-route="home"]'); }
  $$(".route").forEach(s => s.hidden = s !== target);
  const r = target.dataset.route;
  if (r === "articles") filterArticles(extra);
  if (r === "contact") { const sel = $("#f-package_slug", target); if (sel) sel.value = extra || ""; }
  $$(".nav a").forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + r));
  $(".nav").classList.remove("nav--open"); $(".menu-btn")?.setAttribute("aria-expanded", "false");
  anchor ? anchor.scrollIntoView() : scrollTo(0, 0);
}
function filterArticles(topic) {
  const s = $('[data-route="articles"]');
  let n = 0;
  $$(".acard", s).forEach(c => { const ok = !topic || c.dataset.topic === topic; c.hidden = !ok; if (ok) n++; });
  $$(".chip", s).forEach(c => c.getAttribute("href") === (topic ? "#topic-" + topic : "#articles") ? c.setAttribute("aria-current", "page") : c.removeAttribute("aria-current"));
  const st = $('[role="status"]', s); if (st) st.textContent = n + (n === 1 ? " article" : " articles");
}
addEventListener("hashchange", route);

/* menu */
$(".menu-btn")?.addEventListener("click", e => { const o = $(".nav").classList.toggle("nav--open"); e.currentTarget.setAttribute("aria-expanded", o); e.currentTarget.textContent = o ? "Close" : "Menu"; });

/* reading options */
const KEY = "wr.prefs", DEF = { size: 0, contrast: false, readable: false, motion: true };
let prefs; try { prefs = { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || "{}") } } catch { prefs = { ...DEF } }
function applyPrefs() {
  const d = document.documentElement.dataset;
  d.size = prefs.size; d.contrast = prefs.contrast ? "high" : "normal"; d.readable = prefs.readable ? "on" : "off"; d.motion = prefs.motion ? "on" : "off";
  try { localStorage.setItem(KEY, JSON.stringify(prefs)) } catch {}
}
const access = $(".access__inner"), tog = $(".access__toggle");
tog.setAttribute("aria-expanded", "false");
const panel = document.createElement("div");
panel.id = "access-panel"; panel.className = "access__panel"; panel.hidden = true; panel.setAttribute("role", "group"); panel.setAttribute("aria-label", "Reading options");
panel.innerHTML = '<fieldset class="seg"><legend>Text size</legend>' + ["Standard", "Large", "Largest"].map((l, i) => '<label><input type="radio" name="size" value="' + i + '"><span>' + l + '</span></label>').join("") + '</fieldset>'
  + '<label class="check"><input type="checkbox" data-p="contrast"><span>High contrast</span></label>'
  + '<label class="check"><input type="checkbox" data-p="readable"><span>Easier reading spacing</span></label>'
  + '<label class="check"><input type="checkbox" data-p="still"><span>Stop animations</span></label>'
  + '<button class="link-btn" type="button">Reset</button>';
access.append(panel);
function syncPanel() {
  $$('input[name=size]', panel).forEach(r => r.checked = +r.value === prefs.size);
  $('[data-p=contrast]', panel).checked = prefs.contrast; $('[data-p=readable]', panel).checked = prefs.readable; $('[data-p=still]', panel).checked = !prefs.motion;
}
tog.addEventListener("click", () => { panel.hidden = !panel.hidden; tog.setAttribute("aria-expanded", !panel.hidden); });
panel.addEventListener("change", e => {
  const t = e.target;
  if (t.name === "size") prefs.size = +t.value;
  if (t.dataset.p === "contrast") prefs.contrast = t.checked;
  if (t.dataset.p === "readable") prefs.readable = t.checked;
  if (t.dataset.p === "still") prefs.motion = !t.checked;
  applyPrefs();
});
$(".link-btn", panel).addEventListener("click", () => { prefs = { ...DEF }; applyPrefs(); syncPanel(); });

/* contact form (preview only: nothing is sent) */
const form = $('[data-route="contact"] form');
form?.addEventListener("submit", e => {
  e.preventDefault();
  $(".notice--error", form)?.remove();
  $$(".err", form).forEach(x => x.remove());
  $$(".field--error", form).forEach(x => x.classList.remove("field--error"));
  const errs = [];
  if (!$("#f-name", form).value.trim()) errs.push(["name", "Please tell us your name."]);
  if (!$("#f-contact", form).value.trim()) errs.push(["contact", "Please give us a way to reach you."]);
  if (errs.length) {
    const box = document.createElement("div");
    box.className = "notice notice--error"; box.setAttribute("role", "alert"); box.tabIndex = -1;
    box.innerHTML = '<h2 class="h3">Please check ' + (errs.length === 1 ? "one thing" : errs.length + " things") + '</h2><ul>' + errs.map(([k, m]) => '<li><a href="#f-' + k + '">' + m + '</a></li>').join("") + '</ul>';
    form.prepend(box);
    errs.forEach(([k, m]) => { const inp = $("#f-" + k, form), f = inp.closest(".field"); f.classList.add("field--error"); const p = document.createElement("p"); p.className = "err"; p.textContent = m; inp.before(p); inp.setAttribute("aria-invalid", "true"); });
    box.querySelectorAll("a").forEach(a => a.addEventListener("click", ev => { ev.preventDefault(); $(a.getAttribute("href"), form).focus(); }));
    box.focus();
    return;
  }
  const ok = document.createElement("div");
  ok.className = "notice notice--ok"; ok.setAttribute("role", "status"); ok.tabIndex = -1;
  ok.innerHTML = '<h2 class="h3">Thank you, we\\'ve got your message.</h2><p>We\\'ll reply within two working days, using the contact method you chose. (Preview only: nothing was sent.)</p>';
  form.replaceWith(ok); ok.focus();
});

/* formats marquee pause button */
$(".marquee__btn")?.addEventListener("click", e => { const b = e.currentTarget, p = b.closest(".marquee").classList.toggle("marquee--paused"); b.setAttribute("aria-pressed", p); b.firstChild.textContent = p ? "Play" : "Pause"; });

applyPrefs(); syncPanel(); route();
}
</script>
</body>
</html>`;

mkdirSync(new URL("../preview/", import.meta.url), { recursive: true });
writeFileSync(new URL("../preview/index.html", import.meta.url), out);
console.log(`preview/index.html: ${routes.length} pages, ${(out.length / 1024).toFixed(0)} KB`);
