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

/* ---- Nav ---- */
const navEl = document.getElementById("nav");
if (navEl) {
  const items = [["home","index.html","Home"],["work","work.html","Work"],["services","services.html","Services"],["contact","contact.html","Contact"]];
  navEl.className = "nav";
  navEl.innerHTML = `
    <div class="wrap">
      <a href="index.html" class="logo"><span class="mark">BB</span>Bobijit Barua</a>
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
        <a href="index.html" class="logo"><span class="mark">BB</span>Bobijit Barua</a>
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
function cardHTML(p) {
  return `
  <a class="card reveal" href="${p.link || LINKS.behance}" target="_blank" rel="noopener" data-cat="${p.category}">
    <div class="thumb">Project image
      ${p.image ? `<img src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.remove()">` : ""}
    </div>
    <span class="tag">${p.category}</span>
    <h3>${p.title}</h3>
    <p>${p.desc || ""}</p>
  </a>`;
}

const featured = document.getElementById("featured");
if (featured && typeof PROJECTS !== "undefined") {
  const list = PROJECTS.filter(p => p.featured).slice(0, 3);
  featured.innerHTML = (list.length ? list : PROJECTS.slice(0, 3)).map(cardHTML).join("");
}

const allGrid = document.getElementById("allWork");
if (allGrid && typeof PROJECTS !== "undefined") {
  allGrid.innerHTML = PROJECTS.map(cardHTML).join("");
  const cats = ["All", ...new Set(PROJECTS.map(p => p.category))];
  const f = document.getElementById("filters");
  f.innerHTML = cats.map((c,i) => `<button class="${i===0?'on':''}" data-c="${c}">${c}</button>`).join("");
  f.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    f.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    allGrid.querySelectorAll(".card").forEach(card => {
      card.style.display = (b.dataset.c === "All" || card.dataset.cat === b.dataset.c) ? "" : "none";
    });
  });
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

/* ---- Reveal on scroll ---- */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
