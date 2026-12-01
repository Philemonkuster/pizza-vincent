// =========================================================
// Pizza Vincent · interactions (sans dépendance)
// =========================================================
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Carte ----------
// [nom, grande, petite, ingrédients, options]
// options : v = végétarienne, m = création maison, n = nouveauté
// (toutes les pizzas ont en plus herbes de Provence et olives)
const MENU = {
  tomate: [
    ["La Fromage", "9,50", "8", "emmental", "v"],
    ["La Jambon", "10,50", "8,50", "jambon cuit, emmental"],
    ["La Provençale", "10,50", "9", "anchois, ail frais, câpres"],
    ["La Mozza", "11", "9", "mozzarella, emmental", "v"],
    ["La Montagnette", "11,50", "10", "jambon cru, fromage de chèvre, emmental"],
    ["La Royale", "11,50", "10", "champignons frais, jambon cuit, emmental"],
    ["La Végétarienne", "11,50", "10", "champignons frais, poivrons frais, oignons, emmental", "v"],
    ["La Mexicaine", "11,50", "10", "chorizo, poivrons frais, emmental"],
    ["La Parme", "11,50", "10", "jambon cru, mozzarella, emmental"],
    ["La Napolitaine", "12", "11", "anchois, mozza, emmental"],
    ["La Catalane", "13", "12", "thon, câpres, emmental, poivrons frais"],
    ["L'Aveyronnaise", "13", "12", "viande de bœuf, roquefort, emmental", "m"],
    ["La Brousse-Chorizo", "13,50", "12,50", "brousse, chorizo, emmental", "m"],
    ["L'Arménienne", "13,50", "12", "viande de bœuf, poivrons frais, oignons, emmental"],
    ["La Poulet Kaï Kaï", "13,50", "12,50", "blanc de poulet, ail frais, poivrons frais, piment, emmental"],
    ["La 4 Fromages", "13,50", "12", "fromage de chèvre, reblochon, mozzarella, emmental", "v"],
    ["La Burger", "14", "13", "viande de bœuf, oignons, pickles, cheddar, emmental"],
    ["La Périgourdine", "14", "13", "magrets de canard fumés, champignons frais, mozza, emmental, touches de crème"],
    ["La Très Viande", "14", "13", "viande de bœuf, chorizo, lardons, emmental", "m"],
    ["L'Artichaut", "15", "13,50", "cœurs d'artichauts, jambon cru, fromage de chèvre, emmental", "mn"],
  ],
  creme: [
    ["La Flam.", "11,50", "10", "lardons, oignons, emmental"],
    ["La Queen", "11,50", "10", "jambon cuit, champignons, emmental"],
    ["La Maya", "12", "11", "fromage de chèvre, un filet de miel, amandes effilées, emmental", "vm"],
    ["La Bleue", "12", "11", "roquefort, cerneaux de noix, emmental", "v"],
    ["La Gratinée", "12,50", "11,50", "saumon fumé, fromage de chèvre, emmental", "m"],
    ["La Savoyarde", "12,50", "11", "jambon cru, reblochon, emmental"],
    ["La Chef", "13", "12", "fromage de chèvre, poivrons frais, oignons, emmental", "v"],
    ["La Tartiflette", "13", "12", "oignons, lardons, reblochon, emmental"],
    ["La Douce", "13,50", "12,50", "magrets de canard fumés, brousse, emmental"],
    ["L'Indienne", "13,50", "12,50", "lamelles de blanc de poulet, oignons, curry, emmental", "m"],
    ["La Très Poisson", "14", "13", "saumon fumé, thon, emmental, parsemée d'aneth", "m"],
    ["La 4 Fro. Blanche", "14", "12,50", "mozzarella, fromage de chèvre, reblochon, emmental", "v"],
  ],
};
// Photos des pizzas (fichiers dans assets/img/pizzas/). Pour en ajouter une : déposer
// le fichier carré (720 × 720 conseillé) et ajouter une ligne ici, rien d'autre à changer.
// Une pizza sans photo affiche une pastille à son nom.
const PHOTOS = {
  "La Fromage": "fromage.webp",
  "La Jambon": "jambon.webp",
  "La Provençale": "provencale.webp",
  "La Mozza": "mozza.webp",
  "La Montagnette": "montagnette.webp",
  "La Royale": "royale.webp",
  "La Végétarienne": "vegetarienne.webp",
  "La Mexicaine": "mexicaine.webp",
  "La Parme": "parme.webp",
  "La Napolitaine": "napolitaine.webp",
  "La Catalane": "catalane.webp",
  "L'Aveyronnaise": "aveyronnaise.webp",
  "La Brousse-Chorizo": "brousse-chorizo.webp",
  "L'Arménienne": "armenienne.webp",
  "La Poulet Kaï Kaï": "poulet-kai-kai.webp",
  "La 4 Fromages": "quatre-fromages.webp",
  "La Burger": "burger.webp",
  "La Périgourdine": "perigourdine.webp",
  "La Très Viande": "tres-viande.webp",
  "L'Artichaut": "artichaut.webp",
  "La Flam.": "flam.webp",
  "La Queen": "queen.webp",
  "La Maya": "maya.webp",
  "La Bleue": "bleue.webp",
  "La Gratinée": "gratinee.webp",
  "La Savoyarde": "savoyarde.webp",
  "La Chef": "chef.webp",
  "La Tartiflette": "tartiflette.webp",
  "La Douce": "douce.webp",
  "L'Indienne": "indienne.webp",
  "La Très Poisson": "tres-poisson.webp",
  "La 4 Fro. Blanche": "quatre-fromages-blanche.webp",
};

const ALL = [
  ...MENU.tomate.map(p => [...p, "tomate"]),
  ...MENU.creme.map(p => [...p, "crème"]),
];
const VIEWS = {
  tomate: ALL.filter(p => p[5] === "tomate"),
  creme: ALL.filter(p => p[5] === "crème"),
  vege: ALL.filter(p => (p[4] || "").includes("v")),
  maison: ALL.filter(p => (p[4] || "").includes("m")),
};

const list = document.getElementById("menu-list");
const empty = document.querySelector(".menu-empty");
const search = document.querySelector("[data-menu-search]");
const tabs = [...document.querySelectorAll("[data-tab]")];
let current = "tomate";

const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function highlight(text, q) {
  if (!q) return esc(text);
  const i = norm(text).indexOf(q);
  if (i < 0) return esc(text);
  return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
}

function renderMenu() {
  const q = norm(search.value.trim());
  // une recherche porte sur toute la carte, sinon on affiche l'onglet choisi
  const items = q ? ALL.filter(p => norm(p[0] + " " + p[3]).includes(q)) : VIEWS[current];
  const showBase = q || current === "vege" || current === "maison";
  list.innerHTML = items.map(([name, big, small, desc, opt = "", base], i) => {
    const photo = PHOTOS[name];
    const short = name.replace(/^(La |L')/, "");
    const long = short.length > 9 ? " is-long" : "";
    const thumb = photo
      ? `<button type="button" class="pz-ph" data-full="assets/img/pizzas/${photo}" aria-label="Voir la photo de ${esc(name)}"><img src="assets/img/pizzas/${photo}" alt="" width="720" height="720" loading="lazy" decoding="async"></button>`
      : `<span class="pz-ph pz-type${base === "crème" ? " is-creme" : ""}${long}" aria-hidden="true"><span>${esc(short)}</span></span>`;
    return `
    <li style="--i:${i}">
      ${thumb}
      <div class="pz-body">
        <div class="row">
          <h4>${highlight(name, q)}${opt.includes("v") ? '<span class="leaf" role="img" aria-label="végétarienne"></span>' : ""}${opt.includes("n") ? '<span class="badge badge-new">Nouveauté</span>' : opt.includes("m") ? '<span class="badge">Maison</span>' : ""}</h4>
          <span class="price"><small>Grande</small>${big} €</span>
          <span class="price"><small>Petite</small>${small} €</span>
        </div>
        <p>${showBase ? `<span class="base">Base ${base} · </span>` : ""}${highlight(desc, q)}</p>
      </div>
    </li>`;
  }).join("");
  empty.hidden = items.length > 0;
}
tabs.forEach(btn => btn.addEventListener("click", () => {
  tabs.forEach(b => b.setAttribute("aria-selected", b === btn));
  current = btn.dataset.tab;
  search.value = "";
  renderMenu();
}));
document.querySelector(".tabs").addEventListener("keydown", e => {
  if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  const i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
  next.focus(); next.click();
});
search.addEventListener("input", () => {
  tabs.forEach(b => b.classList.toggle("is-dim", !!search.value));
  renderMenu();
});
renderMenu();

// ---------- Ouvert / fermé (heure de Paris) ----------
// jour (0 = dimanche) -> créneaux en minutes depuis minuit.
// Ouverture à 17h du mardi au dimanche. L'heure de fermeture (22h) est à confirmer avec Vincent.
const OPEN = 17 * 60, CLOSE = 22 * 60;
const SLOTS = { 0: [[OPEN, CLOSE]], 1: [], 2: [[OPEN, CLOSE]], 3: [[OPEN, CLOSE]], 4: [[OPEN, CLOSE]], 5: [[OPEN, CLOSE]], 6: [[OPEN, CLOSE]] };
const fmt = m => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`;
function parisNow() {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = t => p.find(x => x.type === t).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, min: +get("hour") * 60 + +get("minute") };
}
function updateStatus() {
  const { day, min } = parisNow();
  const open = SLOTS[day].find(([a, b]) => min >= a && min < b);
  let text;
  if (open) text = "Ouvert · on vous attend";
  else {
    const later = SLOTS[day].find(([a]) => a > min);
    if (later) text = `Ouvre ce soir à ${fmt(later[0])}`;
    else {
      let d = (day + 1) % 7, n = 1;
      while (!SLOTS[d].length) { d = (d + 1) % 7; n++; }
      const names = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
      text = `Ouvre ${n === 1 ? "demain" : names[d]} à ${fmt(SLOTS[d][0][0])}`;
    }
  }
  document.querySelectorAll("[data-status]").forEach(el => { el.textContent = text; el.classList.toggle("is-open", !!open); });
  document.querySelectorAll("[data-day]").forEach(tr => tr.classList.toggle("today", +tr.dataset.day === day));
}
updateStatus();
setInterval(updateStatus, 60000);

// ---------- Le savoir-faire : la photo suit l'étape lue ----------
(() => {
  const imgs = document.querySelectorAll(".geste-media img");
  const n = document.querySelector("[data-geste-n]");
  const steps = document.querySelectorAll(".geste-steps li");
  if (!("IntersectionObserver" in window) || !imgs.length) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const k = +e.target.dataset.step;
    imgs.forEach((img, i) => img.classList.toggle("is-active", i === k));
    steps.forEach((s, i) => s.classList.toggle("is-current", i === k));
    n.textContent = String(k + 1).padStart(2, "0");
  }), { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach(s => io.observe(s));
  steps[0]?.classList.add("is-current");
})();

// ---------- Rails horizontaux ----------
document.querySelectorAll("[data-rail-nav]").forEach(nav => {
  const rail = document.getElementById(nav.dataset.railNav);
  nav.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    const card = rail.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 20 : 300;
    rail.scrollBy({ left: step * +b.dataset.dir, behavior: reduceMotion ? "auto" : "smooth" });
  }));
});

// ---------- Galerie ----------
const lb = document.getElementById("lightbox");
document.querySelectorAll(".gallery button").forEach(b => b.addEventListener("click", () => {
  const img = lb.querySelector("img");
  img.src = b.dataset.full;
  img.alt = b.querySelector("img").alt;
  lb.showModal();
}));
lb.addEventListener("click", () => lb.close());
list.addEventListener("click", e => {
  const b = e.target.closest(".pz-ph[data-full]");
  if (!b) return;
  const img = lb.querySelector("img");
  img.src = b.dataset.full;
  img.alt = b.getAttribute("aria-label").replace("Voir la photo de ", "Pizza ");
  lb.showModal();
});

// ---------- Barre du haut, barre d'action, progression ----------
(() => {
  const bar = document.querySelector(".topbar");
  const action = document.querySelector(".actionbar");
  const hero = document.querySelector(".hero");
  const prog = document.querySelector(".progress");
  let ticking = false;
  const update = () => {
    bar.classList.toggle("is-solid", scrollY > 8);
    action.classList.toggle("is-shown", scrollY > hero.offsetHeight * 0.55);
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : 0);
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
})();

// ---------- Titres découpés en mots ----------
document.querySelectorAll(".h2").forEach(h => {
  let i = 0;
  const split = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(" "); return; }
        const w = document.createElement("span");
        w.className = "w";
        w.innerHTML = `<span style="--wi:${i++}"></span>`;
        w.firstChild.textContent = part;
        frag.append(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) split(n);
  });
  split(h);
  if (!h.closest(".reveal")) h.classList.add("reveal");
});

// ---------- Apparition douce au défilement ----------
(() => {
  const items = document.querySelectorAll(".reveal");
  document.querySelectorAll(".rail, .figures, .infos, .boissons-cards").forEach(group => {
    [...group.querySelectorAll(":scope > .reveal")].forEach((el, i) => el.style.setProperty("--d", `${Math.min(i, 4) * 0.08}s`));
  });
  document.querySelectorAll(".hero .reveal").forEach((el, i) => el.style.setProperty("--d", `${0.1 + i * 0.1}s`));
  if (!("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    io.unobserve(e.target);
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  items.forEach(el => io.observe(el));
})();

// ---------- Thème jour / soir ----------
(() => {
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const btn = document.querySelector("[data-theme-toggle]");
  const apply = t => {
    root.dataset.theme = t;
    if (meta) meta.content = t === "dark" ? "#1A1410" : "#F4ECDD";
    btn?.setAttribute("aria-label", t === "dark" ? "Passer en mode jour" : "Passer en mode soir");
  };
  apply(root.dataset.theme || "light");
  btn?.addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    apply(t);
    try { localStorage.setItem("vincent-theme", t); } catch (e) {}
  });
})();

// ---------- Chiffres qui comptent ----------
(() => {
  const els = document.querySelectorAll(".figures strong");
  if (!("IntersectionObserver" in window) || reduceMotion) return;
  els.forEach(el => { el.dataset.target = el.textContent; el.textContent = "0"; });
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target, target = +el.dataset.target, t0 = performance.now(), dur = 1300;
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  els.forEach(el => io.observe(el));
})();

// ---------- Menu du haut : section en cours ----------
(() => {
  const links = [...document.querySelectorAll(".topnav a")];
  if (!links.length || !("IntersectionObserver" in window)) return;
  const byId = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle("is-active", a === byId.get(e.target.id)));
  }), { rootMargin: "-45% 0px -50% 0px" });
  byId.forEach((a, id) => { const sec = document.getElementById(id); if (sec) io.observe(sec); });
})();

// photos plus bas : fondu à l'arrivée
document.querySelectorAll('img[loading="lazy"]').forEach(img => {
  if (img.closest(".geste-media")) return;
  if (img.complete && img.naturalWidth) return;
  img.classList.add("fade-in");
  const done = () => img.classList.add("is-loaded");
  img.addEventListener("load", done, { once: true });
  img.addEventListener("error", done, { once: true });
});
