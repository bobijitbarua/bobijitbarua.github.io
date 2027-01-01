/* Shared nav, footer, project cards and small interactions */
const LINKS = {
  behance: "https://www.behance.net/Bobijit",
  linkedin: "https://www.linkedin.com/in/bobijit-barua-183260217/",
  instagram: "https://www.instagram.com/bobijit_barua/",
  facebook: "https://www.facebook.com/profile.php?id=100091301988790",
  email: "bobijitbarua360@gmail.com",
  whatsapp: "https://wa.me/8801850568656"
};

const page = document.body.dataset.page || "home";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---- Nav ---- */
const navEl = document.getElementById("nav");
if (navEl) {
  const items = [["home","index.html","Home"],["work","work.html","Work"],["services","services.html","Services"],["about","about.html","About"],["contact","contact.html","Contact"]];
  navEl.className = "nav";
  navEl.innerHTML = `
    <div class="wrap">
      <a href="index.html" class="logo"><span class="mark"><img src="logo.png" alt="Bobijit Barua logo" width="44" height="44"></span>Bobijit Barua</a>
      <nav class="nav-links" id="navLinks">
        ${items.map(([k,h,t]) => `<a href="${h}" class="${k===page?'active':''}">${t}</a>`).join("")}
      </nav>
      <a href="contact.html" class="btn btn-ghost">Let’s connect ↗</a>
      <button class="menu-btn" aria-label="Menu" id="menuBtn">☰</button>
    </div>`;
  document.getElementById("menuBtn").onclick = () => document.getElementById("navLinks").classList.toggle("open");
}

/* ---- Footer ---- */
const footEl = document.getElementById("footer");
if (footEl) {
  footEl.className = "footer";
  footEl.innerHTML = `
    <div class="wrap">
      <div class="cta">
        <div><h2>Have a project in mind?</h2><p>Let’s build a brand your customers will remember.</p></div>
        <a href="contact.html" class="btn btn-white">Start a project →</a>
      </div>
      <hr>
      <div class="foot-bottom">
        <a href="index.html" class="logo"><span class="mark"><img src="logo.png" alt="Bobijit Barua logo" width="44" height="44"></span>Bobijit Barua</a>
        <div class="socials">
          <a href="${LINKS.behance}" target="_blank" rel="noopener">Behance</a>
          <a href="${LINKS.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
          <a href="${LINKS.instagram}" target="_blank" rel="noopener">Instagram</a>
          <a href="${LINKS.facebook}" target="_blank" rel="noopener">Facebook</a>
        </div>
        <span class="copy">© ${new Date().getFullYear()} Bobijit Barua. All rights reserved.</span>
      </div>
    </div>`;
}

/* ---- Project cards ---- */
const hasProjects = typeof PROJECTS !== "undefined";
function projectHref(p) { return p.gallery ? `project.html?id=${encodeURIComponent(p.id)}` : (p.link || LINKS.behance); }
function cardHTML(p) {
  const ext = !p.gallery;
  return `
  <a class="card reveal" href="${projectHref(p)}" ${ext ? 'target="_blank" rel="noopener"' : ""} data-cat="${esc(p.category)}">
    <div class="thumb">
      <img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="badge">${p.video ? "Play video ▶" : ext ? "Behance ↗" : "Case study →"}</span>
    </div>
    <span class="tag">${esc(p.category)}${p.client ? " · " + esc(p.client) : ""}</span>
    <h3>${esc(p.title)}</h3>
  </a>`;
}

/* Home: featured */
const featured = document.getElementById("featured");
if (featured && hasProjects) {
  featured.innerHTML = PROJECTS.filter(p => p.featured).slice(0, 6).map(cardHTML).join("");
}

/* Home: category tiles */
const catTiles = document.getElementById("catTiles");
if (catTiles && hasProjects) {
  catTiles.innerHTML = CATEGORIES.map(c => {
    const list = PROJECTS.filter(p => p.category === c);
    if (!list.length) return "";
    return `<a class="cat reveal" href="work.html?cat=${encodeURIComponent(c)}">
      <img src="${esc(list[0].cover)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="cat-in"><b>${esc(c)}</b><small>${list.length} project${list.length > 1 ? "s" : ""} →</small></span>
    </a>`;
  }).join("");
}

/* Work page: grid + filters */
const allGrid = document.getElementById("allWork");
if (allGrid && hasProjects) {
  allGrid.innerHTML = PROJECTS.map(cardHTML).join("");
  const cats = ["All", ...CATEGORIES.filter(c => PROJECTS.some(p => p.category === c))];
  const f = document.getElementById("filters");
  const count = c => c === "All" ? PROJECTS.length : PROJECTS.filter(p => p.category === c).length;
  f.innerHTML = cats.map(c => `<button data-c="${esc(c)}">${esc(c)} <em>${count(c)}</em></button>`).join("");
  const apply = c => {
    f.querySelectorAll("button").forEach(x => x.classList.toggle("on", x.dataset.c === c));
    allGrid.querySelectorAll(".card").forEach(card => {
      card.style.display = (c === "All" || card.dataset.cat === c) ? "" : "none";
      card.classList.add("in");
    });
    const u = new URL(location); c === "All" ? u.searchParams.delete("cat") : u.searchParams.set("cat", c); history.replaceState(null, "", u);
  };
  f.addEventListener("click", e => { const b = e.target.closest("button"); if (b) apply(b.dataset.c); });
  const start = new URLSearchParams(location.search).get("cat");
  apply(cats.includes(start) ? start : "All");
}

/* Project detail page */
const detail = document.getElementById("projectDetail");
if (detail && hasProjects) {
  const id = new URLSearchParams(location.search).get("id");
  const p = PROJECTS.find(x => x.id === id && x.gallery);
  if (!p) {
    detail.innerHTML = `<div class="wrap" style="padding:120px 0;text-align:center"><h2 class="h2">Project not found</h2><p style="margin:16px 0 32px;color:var(--mid)">It may have moved.</p><a class="btn btn-primary" href="work.html">See all work →</a></div>`;
  } else {
    document.title = `${p.title} — Bobijit Barua`;
    document.getElementById("pdCat").textContent = p.category;
    document.getElementById("pdTitle").textContent = p.title;
    document.getElementById("pdDesc").textContent = p.desc || "";
    document.getElementById("pdClient").textContent = p.client || "—";
    document.getElementById("pdType").textContent = p.category;
    document.getElementById("pdCount").textContent = `${p.gallery.length} designs`;
    const g = document.getElementById("pdGallery");
    g.innerHTML = p.gallery.map((src, i) => `<button class="shot reveal" data-i="${i}"><img src="${esc(src)}" alt="${esc(p.title)} ${i + 1}" loading="lazy"></button>`).join("");
    /* lightbox */
    const lb = document.getElementById("lightbox"), lbImg = lb.querySelector("img");
    let cur = 0;
    const show = i => { cur = (i + p.gallery.length) % p.gallery.length; lbImg.src = p.gallery[cur]; lb.classList.add("open"); };
    g.addEventListener("click", e => { const s = e.target.closest(".shot"); if (s) show(+s.dataset.i); });
    lb.querySelector(".lb-close").onclick = () => lb.classList.remove("open");
    lb.querySelector(".lb-prev").onclick = () => show(cur - 1);
    lb.querySelector(".lb-next").onclick = () => show(cur + 1);
    lb.addEventListener("click", e => { if (e.target === lb) lb.classList.remove("open"); });
    document.addEventListener("keydown", e => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") lb.classList.remove("open");
      if (e.key === "ArrowRight") show(cur + 1);
      if (e.key === "ArrowLeft") show(cur - 1);
    });
  }
}

/* Clients logo grid */
const clientGrid = document.getElementById("clientGrid");
if (clientGrid && typeof CLIENTS !== "undefined" && CLIENTS.length) {
  clientGrid.innerHTML = CLIENTS.map(c => `<div class="client reveal" title="${esc(c.name)}"><img src="${esc(c.logo)}" alt="${esc(c.name)} logo" loading="lazy"></div>`).join("");
  document.getElementById("clientsSec").hidden = false;
}


/* ---- Contact form → opens email app with the message filled in ---- */
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = `New project: ${d.get("type")} — ${d.get("name")}`;
    const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nProject type: ${d.get("type")}\n\n${d.get("message")}`;
    window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

/* ---- Glass cursor (desktop) ---- */
if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
  const dot = document.createElement("div"), ring = document.createElement("div");
  dot.className = "cur-dot"; ring.className = "cur-ring"; ring.innerHTML = "<b></b>";
  document.body.append(dot, ring);
  document.documentElement.classList.add("has-cur");
  let mx = -100, my = -100, rx = -100, ry = -100;
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; document.body.classList.add("cur-on"); dot.style.transform = `translate(${mx}px,${my}px)`; }, { passive: true });
  document.addEventListener("mouseleave", () => document.body.classList.remove("cur-on"));
  (function loop() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
  document.addEventListener("mouseover", e => {
    const lab = e.target.closest("[data-cursor]");
    const hov = e.target.closest("a, button, .card, .cat, .shot, .phone, .svc, .client, .tool, input, textarea, select");
    document.body.classList.toggle("cur-label", !!lab);
    document.body.classList.toggle("cur-hover", !lab && !!hov);
    ring.querySelector("b").textContent = lab ? lab.dataset.cursor : "";
  });
}

/* ---- Reveal on scroll ---- */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .08 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
