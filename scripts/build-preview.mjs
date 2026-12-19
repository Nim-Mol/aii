// Builds a single self-contained HTML preview of the storefront from the REAL running app,
// so the design can be reviewed as a claude.ai artifact (no server needed).
//   npm run build && npx next start -p 3100   (in another shell)
//   npm run preview:html                       -> preview/index.html
// Pages are server-rendered snapshots; a small vanilla script re-creates the client
// behaviour (age gate, discreet mode, bag, shop filters) and routes on #hash.
import { mkdirSync, writeFileSync } from "node:fs";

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

const products = JSON.parse(await get("/api/products"));
const home = await get("/");
const shop = await get("/shop");
const pdps = await Promise.all(products.map((p) => get(`/product/${p.slug}`)));

// CSS: the app's own stylesheets minus next/font @font-face rules (Google Fonts serves the same families).
const cssHrefs = [...home.matchAll(/<link rel="stylesheet" href="([^"]+\.css)"/g)].map((m) => m[1]);
let css = (await Promise.all(cssHrefs.map(get))).join("\n");
css = css.replace(/@font-face\s*{[^}]*}/g, "");

const htmlClass = pick(home, /<html[^>]*class="([^"]*)"/, "html class");
const main = (html) => pick(html, /<main id="main">([\s\S]*?)<\/main>/, "main");
const header = pick(home, /<header[\s\S]*?<\/header>/, "header");
const footer = pick(home, /<footer[\s\S]*?<\/footer>/, "footer");
const drawer = pick(home, /<div class="scrim[\s\S]*?<\/aside>/, "drawer");

// /shop?mood=x&category=y -> #mood-x-type-y, /product/slug -> #slug, / -> #home
const toHash = (href) => {
  const u = new URL(href.replace(/&amp;/g, "&"), "http://x");
  if (u.pathname === "/" && u.hash) return u.hash;
  if (u.pathname === "/") return "#home";
  if (u.pathname.startsWith("/product/")) return "#" + u.pathname.slice(9);
  if (u.pathname === "/shop") {
    const m = u.searchParams.get("mood");
    const c = u.searchParams.get("category");
    return m && c ? `#mood-${m}-type-${c}` : m ? `#mood-${m}` : c ? `#type-${c}` : "#shop";
  }
  return href;
};
let n = 0;
const clean = (html) => {
  const p = `r${n++}-`; // keep SVG gradient ids unique per page
  return html
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/href="(\/[^"]*)"/g, (_, h) => `href="${toHash(h)}"`)
    .replace(/id="((?:g|h)-[^"]+)"/g, `id="${p}$1"`)
    .replace(/url\(#((?:g|h)-[^)]+)\)/g, `url(#${p}$1)`);
};

const pages = [
  ["home", main(home)],
  ["shop", main(shop)],
  ...products.map((p, i) => [p.slug, main(pdps[i])]),
];
const body = pages.map(([id, html]) => `<section class="route" data-route="${id}" hidden>${clean(html)}</section>`).join("\n");

const lite = products.map(({ slug, name, discreet_name, price_cents, palette }) => ({ slug, name, discreet_name, price_cents, palette }));

const out = `<!DOCTYPE html>
<html lang="en" class="${htmlClass}" data-discreet="off">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nocturne storefront preview</title>
<meta name="claude:search" content="A clickable design preview of Nocturne, an intimate-wellness online shop. Browse the home page, shop by mood, open product pages, try discreet mode and add items to a bag. Dark plum gallery look with liquid colour and a large serif headline. Also known as an e-commerce storefront mock-up.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,100..900,0..100,0..1;1,9..144,100..900,0..100,0..1&family=Manrope:wght@200..800&display=swap">
<style>${css}
.route[hidden]{display:none}
.preview-note{position:fixed;left:14px;bottom:14px;z-index:90;font-size:12px;padding:6px 12px;border-radius:99px;background:rgb(26 14 25 / .8);border:1px solid var(--line);color:var(--cream-60)}
</style>
</head>
<body>
<a href="#main" class="skip">Skip to content</a>
${clean(header)}
<main id="main">
${body}
</main>
${clean(footer)}
${clean(drawer)}
<p class="preview-note">Design preview · sample products</p>
<script>
{
const P = ${JSON.stringify(lite)};
const MOODS = {solo:["Solo","Time that's entirely yours."],together:["Together","Made to be shared."],curious:["Curious","Gentle first steps into something new."],slow:["Slow","Unhurried, sensory, ritual."]};
const CATS = {vibrators:"Vibrators",massagers:"Massagers",couples:"For couples",wellness:"Wellness",play:"Play",sets:"Gift sets"};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} } };
const money = c => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(c / 100);
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const bySlug = Object.fromEntries(P.map(p => [p.slug, p]));

/* routing */
function route() {
  const h = location.hash.slice(1) || "home";
  let id = h, filt = null;
  const m = h.match(/^mood-(\\w+?)(?:-type-(\\w+))?$/), t = h.match(/^type-(\\w+)$/);
  if (h === "shop" || m || t) { id = "shop"; filt = { mood: m?.[1], cat: m?.[2] || t?.[1] }; }
  const target = $('[data-route="' + id + '"]');
  $$(".route").forEach(s => s.hidden = s !== (target || $('[data-route="home"]')));
  if (!target) { $('[data-route="home"]').hidden = false; const el = document.getElementById(h); el ? el.scrollIntoView() : scrollTo(0, 0); return; }
  if (filt) filterShop(filt);
  scrollTo(0, 0);
}
function filterShop({ mood, cat }) {
  const s = $('[data-route="shop"]');
  let shown = 0;
  $$(".card", s).forEach(c => { const ok = (!mood || c.dataset.moods.split(" ").includes(mood)) && (!cat || c.dataset.category === cat); c.hidden = !ok; if (ok) shown++; });
  const cur = mood && cat ? "#mood-" + mood + "-type-" + cat : mood ? "#mood-" + mood : cat ? "#type-" + cat : "#shop";
  // re-point chips so mood and type combine, mirroring the server version
  $$(".filters__row", s).forEach((row, i) => $$(".chip", row).forEach((a, j) => {
    const keys = i === 0 ? [undefined, ...Object.keys(MOODS)] : [undefined, ...Object.keys(CATS)];
    const k = keys[j], mo = i === 0 ? k : mood, ca = i === 0 ? cat : k;
    a.href = mo && ca ? "#mood-" + mo + "-type-" + ca : mo ? "#mood-" + mo : ca ? "#type-" + ca : "#shop";
    a.classList.toggle("chip--on", i === 0 ? k === mood : k === cat);
  }));
  $(".shop__head .eyebrow", s).textContent = shown + " pieces";
  const h1 = $(".shop__head h1", s);
  h1.innerHTML = mood ? "For <em>" + MOODS[mood][0].toLowerCase() + "</em> moments" : cat ? esc(CATS[cat]) : "The whole <em>collection</em>";
  let blurb = $(".shop__head .muted", s);
  if (mood) { if (!blurb) { blurb = document.createElement("p"); blurb.className = "muted"; h1.after(blurb); } blurb.textContent = MOODS[mood][1]; } else blurb?.remove();
}
addEventListener("hashchange", route);

/* discreet mode */
let discreet = store.get("nocturne.discreet", false);
function applyDiscreet() {
  document.documentElement.dataset.discreet = discreet ? "on" : "off";
  const sw = $(".switch"); sw.classList.toggle("switch--on", discreet); sw.setAttribute("aria-checked", discreet);
  $(".logo").lastChild.textContent = discreet ? "N." : "Nocturne";
  $$(".card").forEach(c => { const p = bySlug[c.dataset.slug]; if (p) $(".card__name", c).textContent = discreet ? p.discreet_name : p.name; });
  document.title = discreet ? "Notes" : "Nocturne storefront preview";
  store.set("nocturne.discreet", discreet); renderBag();
}
$(".switch").addEventListener("click", () => { discreet = !discreet; applyDiscreet(); });
addEventListener("keydown", e => {
  if (e.target.closest("input,textarea,select")) return;
  if (e.key.toLowerCase() === "d" && !e.metaKey && !e.ctrlKey && !e.altKey) { discreet = !discreet; applyDiscreet(); }
  if (e.key === "Escape") openBag(false);
});

/* bag */
let lines = store.get("nocturne.cart", []);
const scrim = $(".scrim"), drawer = $(".drawer");
function openBag(o) { scrim.classList.toggle("scrim--open", o); drawer.classList.toggle("drawer--open", o); drawer.inert = !o; drawer.setAttribute("aria-hidden", !o); }
function renderBag() {
  const count = lines.reduce((n, l) => n + l.qty, 0), sub = lines.reduce((n, l) => n + l.qty * l.price_cents, 0);
  $(".bag__count").textContent = count; $(".bag").setAttribute("aria-label", "Open bag, " + count + " items");
  const left = Math.max(0, 7500 - sub);
  $(".ship p").textContent = left > 0 ? "You're " + money(left) + " from free, discreet shipping." : "Free discreet shipping unlocked.";
  $(".ship__bar span").style.width = Math.min(100, sub / 75) + "%";
  $(".drawer__total strong").textContent = money(sub);
  $(".drawer__foot .btn").disabled = !lines.length;
  const host = $(".lines, .drawer__empty", drawer);
  const html = lines.length ? '<ul class="lines">' + lines.map(l => '<li class="line"><span class="line__swatch" style="background:radial-gradient(circle at 35% 30%, #fff8, ' + esc(l.palette[0]) + ' 30%, ' + esc(l.palette[1]) + ')"></span><div class="line__info"><strong>' + esc(discreet ? l.discreet_name : l.name) + '</strong><span class="muted">' + money(l.price_cents) + '</span></div><div class="qty"><button data-q="' + esc(l.slug) + '" data-d="-1" aria-label="Decrease quantity">−</button><span>' + l.qty + '</span><button data-q="' + esc(l.slug) + '" data-d="1" aria-label="Increase quantity">+</button></div></li>').join("") + "</ul>"
    : '<div class="drawer__empty"><div class="drawer__empty-orb"></div><p class="muted">Nothing here yet. Take your time.</p></div>';
  host.outerHTML = html;
  store.set("nocturne.cart", lines);
}
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) { e.preventDefault(); const p = bySlug[add.dataset.add]; const f = lines.find(l => l.slug === p.slug); f ? f.qty++ : lines.push({ ...p, qty: 1 }); renderBag(); openBag(true); return; }
  const q = e.target.closest("[data-q]");
  if (q) { const l = lines.find(x => x.slug === q.dataset.q); l.qty += +q.dataset.d; lines = lines.filter(x => x.qty > 0); renderBag(); return; }
  if (e.target.closest(".bag")) openBag(true);
  if (e.target.closest(".scrim, .drawer .icon-btn")) openBag(false);
  const nf = e.target.closest(".newsletter__form .btn"); if (nf) { e.preventDefault(); nf.textContent = "Subscribed ✓"; }
});
$(".newsletter__form")?.addEventListener("submit", e => e.preventDefault());

/* header + hero */
const hdr = $(".header"); const onScroll = () => hdr.classList.toggle("header--scrolled", scrollY > 24); addEventListener("scroll", onScroll, { passive: true });
const hero = $(".hero");
if (hero && !matchMedia("(prefers-reduced-motion: reduce)").matches) hero.addEventListener("pointermove", e => { const r = hero.getBoundingClientRect(); hero.style.setProperty("--mx", (e.clientX - r.left) / r.width * 100 + "%"); hero.style.setProperty("--my", (e.clientY - r.top) / r.height * 100 + "%"); });

/* age gate */
if (!store.get("nocturne.age-ok", false)) {
  const g = document.createElement("div");
  g.className = "agegate"; g.setAttribute("role", "dialog"); g.setAttribute("aria-modal", "true");
  g.innerHTML = '<div class="agegate__orb"></div><div class="agegate__card"><p class="eyebrow">Before you step inside</p><h2 class="display-md">This space is for <em>adults</em>.</h2><p class="muted">Please confirm you are 18 or older (or the age of majority where you live).</p><div class="agegate__actions"><button class="btn btn--primary">I am 18 or older</button><a class="btn btn--ghost" href="https://www.google.com">Leave</a></div></div>';
  document.body.append(g);
  $("button", g).addEventListener("click", () => { store.set("nocturne.age-ok", true); g.remove(); });
}

applyDiscreet(); route(); onScroll();
}
</script>
</body>
</html>`;

mkdirSync(new URL("../preview/", import.meta.url), { recursive: true });
writeFileSync(new URL("../preview/index.html", import.meta.url), out);
console.log(`preview/index.html: ${pages.length} pages, ${(out.length / 1024).toFixed(0)} KB`);
