/* =========== Home page interactions =========== */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const E = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const P = typeof PROJECTS !== "undefined" ? PROJECTS : [];
  const V = typeof VIDEOS !== "undefined" ? VIDEOS : [];
  const href = p => p.gallery ? `project.html?id=${encodeURIComponent(p.id)}` : (p.link || "https://www.behance.net/Bobijit");
  const touch = matchMedia("(hover:none)").matches;

  /* ---- Hero: split PORTFOLIO into letters ---- */
  $$(".hero-title .split").forEach(el => {
    el.innerHTML = [...el.textContent].map((c, i) => `<span class="ch" style="animation-delay:${0.08 + i * 0.06}s">${c}</span>`).join("");
  });

  /* ---- Hero: mouse parallax + scroll parallax ---- */
  const hero = $(".hero"), title = $(".hero-title"), pimg = $("#portrait img"), glowBox = $("#portrait");
  if (hero && !touch) {
    hero.addEventListener("mousemove", e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      if (pimg) pimg.style.transform = `translate(${x * -14}px,${y * -8}px)`;
      if (title) title.style.transform = `translate(${x * 18}px,${y * 8}px)`;
    });
  }
  addEventListener("scroll", () => {
    const y = scrollY;
    if (y < 900 && title) title.style.translate = `0 ${y * 0.25}px`;
  }, { passive: true });

  /* ---- White ticker ---- */
  const services = ["BRAND IDENTITY", "LOGO DESIGN", "SOCIAL MEDIA CREATIVES", "PRINT & PACKAGING", "MOTION DESIGN", "AI VIDEO & UGC", "WEBSITE DESIGN", "VIDEO EDITING"];
  const tick = $("#ticker");
  if (tick) {
    const one = services.map(s => `<span>${E(s)}<i></i></span>`).join("");
    tick.innerHTML = one + one + one + one;
  }

  /* ---- Count-up stats ---- */
  const pc = $("#projCount");
  if (pc) pc.dataset.count = Math.floor((P.length + V.length) / 5) * 5;
  const counters = $$("[data-count]");
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count;
    /* visible steps: 1,2,3…7 · 10,20…100 · 5,10…75 */
    const inc = end <= 12 ? 1 : end % 10 === 0 ? 10 : end % 5 === 0 ? 5 : Math.ceil(end / 10);
    const steps = Math.ceil(end / inc), tick = Math.max(90, Math.min(160, 1400 / steps));
    let v = 0; el.textContent = "0";
    const id = setInterval(() => {
      v = Math.min(end, v + inc); el.textContent = v;
      el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
      if (v >= end) clearInterval(id);
    }, tick);
    cio.unobserve(el);
  }), { threshold: .6 });
  counters.forEach(c => cio.observe(c));

  /* ---- Coverflow builder ---- */
  function buildFlow(root) {
    const src = root.dataset.source || "";
    const limit = +root.dataset.limit || 12;
    let items = [];
    if (src.startsWith("cat:")) {
      items = P.filter(p => p.category === src.slice(4)).slice(0, limit)
        .map(p => ({ img: p.cover, title: p.title, sub: p.client || p.category, href: href(p), ext: !p.gallery }));
    } else if (src === "posts") {
      const POSTS = [
        ["pn-all-in-one", "One Connection, Unlimited Speed", "Plusnet · Internet service"], ["pp-biriyani", "Super Delicious Biriyani", "Petuk Panda · Restaurant"],
        ["sh-eid-1", "Eid Collection", "Shareek · Womenswear"], ["bd45-laundry-time", "It's Laundry Time", "BD Wash · Laundry"],
        ["pn-newspaper-100mbps", "Plusnet Times — 100 Mbps", "Plusnet · Internet service"], ["pp-fried-rice", "Friday Special Fried Rice", "Petuk Panda · Restaurant"],
        ["ev-dj-monica", "Bollywood Night", "DJ Monica · Event"], ["ew-2", "Blue Oudh", "Exclusive World · Perfume"],
        ["pn-christmas", "Merry Christmas — Cable Tree", "Plusnet · Internet service"], ["sh-eid-3", "Eid Collection", "Shareek · Womenswear"],
        ["bd45-services", "Laundry · Dry · Cleaning", "BD Wash · Laundry"], ["pp-breakfast", "Special Breakfast", "Petuk Panda · Restaurant"],
        ["pn-neighbor-wifi", "Is Your Neighbour Using Your WiFi?", "Plusnet · Internet service"], ["bd45-laundry-date", "A Laundry Date", "BD Wash · Laundry"],
        ["pn-ctg-hut", "CTG Hut Movies", "Plusnet · Internet service"], ["sh-eid-2", "Eid Collection", "Shareek · Womenswear"],
        ["pp-lunch", "Lunch at the Office", "Petuk Panda · Restaurant"], ["pn-chatgaya", "শরর এক মাথাত্তুন", "Plusnet · Internet service"],
        ["ew-5", "Exclusive World", "Exclusive World · Perfume"], ["bd45-stress", "Goodbye Laundry Stress", "BD Wash · Laundry"],
        ["pn-mini-package", "Small Package, Super Speed", "Plusnet · Internet service"], ["pn-wifi-connect", "2G or 5G? WiFi Tips", "Plusnet · Internet service"]
      ];
      const link = t => /plusnet|pn-/.test(t) ? "project.html?id=plusnet" : /ew-/.test(t) ? "project.html?id=exclusive-world" : /bd/.test(t) ? "project.html?id=bd-wash" : "work.html?cat=Social%20Media";
      items = POSTS.map(([f, t, c]) => ({ img: `work/${f}.webp`, title: t, sub: c, href: link(f), ext: false }));
    } else if (src.startsWith("videos:")) {
      items = V.filter(v => v.group === src.slice(7)).map(v => ({ video: v.src, img: v.poster, title: v.title, sub: v.client, tag: v.tag }));
    }
    if (!items.length) { root.closest(".show")?.remove(); return; }
    const isVid = !!items[0].video;
    root.innerHTML = `<div class="flow-stage">${items.map((it, i) => `
      <div class="fcard" data-i="${i}" ${isVid ? "" : `data-cursor="View"`}>
        ${isVid ? `<span class="vtag">${E(it.tag)}</span><button class="snd" aria-label="Sound">🔇</button>
          <video muted loop playsinline preload="none" poster="${E(it.img)}" data-src="${E(it.video)}"></video>`
        : `<img src="${E(it.img)}" alt="${E(it.title)}" loading="lazy" referrerpolicy="no-referrer">`}
        <div class="fc-cap"><b>${E(it.title)}</b><small>${E(it.sub)}</small></div>
      </div>`).join("")}</div>
      <div class="flow-nav"><button class="fp" aria-label="Previous">←</button>
        <span class="flow-count"><span class="fcur">01</span> <em>/ ${String(items.length).padStart(2, "0")}</em></span>
        <button class="fn" aria-label="Next">→</button></div>`;
    const cards = $$(".fcard", root), n = cards.length;
    let cur = 0, timer = null, hover = false, inView = false;
    const mobile = () => innerWidth < 760;
    function render() {
      const portrait = root.classList.contains("flow-portrait");
      const gap = isVid ? (mobile() ? 150 : 230) : portrait ? (mobile() ? 140 : 240) : (mobile() ? 150 : 300);
      cards.forEach((c, i) => {
        let o = i - cur; if (o > n / 2) o -= n; if (o < -n / 2) o += n;
        const a = Math.abs(o);
        c.style.transform = `translateX(${o * gap}px) translateZ(${-a * 140}px) rotateY(${o * -16}deg) scale(${1 - Math.min(a, 3) * 0.08})`;
        c.style.opacity = a > 3 ? 0 : 1 - a * 0.22;
        c.style.zIndex = 50 - a;
        c.style.filter = a ? `brightness(${1 - a * 0.18}) blur(${a > 1 ? 1.5 : 0}px)` : "none";
        c.style.pointerEvents = a > 3 ? "none" : "auto";
        c.classList.toggle("active", a === 0);
        if (isVid) {
          const v = $("video", c);
          if (a === 0 && inView) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }
          else { v.pause(); v.muted = true; const b = $(".snd", c); if (b) b.textContent = "🔇"; }
        }
      });
      $(".fcur", root).textContent = String(cur + 1).padStart(2, "0");
    }
    const go = d => { cur = (cur + d + n) % n; render(); };
    $(".fp", root).onclick = () => go(-1);
    $(".fn", root).onclick = () => go(1);
    cards.forEach((c, i) => c.addEventListener("click", e => {
      if (e.target.closest(".snd")) return;
      if (i !== cur) { cur = i; render(); return; }
      const it = items[i];
      if (isVid) openVideo(it.video);
      else if (it.ext) window.open(it.href, "_blank", "noopener"); else location.href = it.href;
    }));
    $$(".snd", root).forEach(b => b.addEventListener("click", e => {
      e.stopPropagation(); const v = $("video", b.parentElement); v.muted = !v.muted; b.textContent = v.muted ? "🔇" : "🔊";
    }));
    root.addEventListener("mouseenter", () => hover = true);
    root.addEventListener("mouseleave", () => hover = false);
    /* swipe */
    let sx = null;
    root.addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
    root.addEventListener("touchend", e => { if (sx === null) return; const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) go(d < 0 ? 1 : -1); sx = null; });
    new IntersectionObserver(es => { inView = es[0].isIntersecting; render(); }, { threshold: .35 }).observe(root);
    timer = setInterval(() => { if (!hover && inView && !isVid) go(1); }, 3200);
    if (isVid) cards.forEach((c, i) => $("video", c).addEventListener("ended", () => i === cur && go(1)));
    addEventListener("resize", render);
    render();
  }
  $$(".flow").forEach(buildFlow);

  /* ---- Logo lane ---- */
  const lane = $("#logoLane");
  if (lane) {
    const logos = P.filter(p => p.category === "Logo Design");
    const one = logos.map(p => `<a href="${E(href(p))}" target="_blank" rel="noopener" data-cursor="View"><img src="${E(p.cover)}" alt="${E(p.title)}" loading="lazy" referrerpolicy="no-referrer"></a>`).join("");
    lane.innerHTML = `<div class="lane-track">${one}${one}</div>`;
  }

  /* ---- Website design stack ---- */
  const WEBS = [
    { img: "work/web-khawaja.webp", mock: "work/mock-khawaja.webp", tall: true, url: "khawajainternational.com", title: "Khawaja International — E-commerce", year: "Client work", desc: "An online shop for industrial sewing machines — bold blue branding, product grids, feature banners and a community section.", tags: ["Figma", "E-commerce", "UI/UX"], link: "work.html?cat=UI%2FUX%20%26%20Web" },
    { img: "work/web-mudrangkon.webp", mock: "work/mock-mudrangkon.webp", tall: true, url: "mudrangkon.com", title: "Mudrangkon — Advertising Agency", year: "Agency website", desc: "A creative agency site with a cinematic hero, filterable recent works and a client logo wall.", tags: ["Figma", "Agency", "Portfolio"], link: "work.html?cat=UI%2FUX%20%26%20Web" },
    { img: "work/web-nike-airmax.webp", mock: "work/mock-nike.webp", url: "nike-airmax-concept", title: "Nike Air Max — Landing Page", year: "Concept", desc: "A bold product landing page concept for the Nike Air Max 90 — big type, floating glass spheres and a clean shop flow.", tags: ["Figma", "Landing page", "Concept"], link: "https://www.behance.net/gallery/256053747/Nike-Air-Max-Landing-Page-Concept-redesign" }
  ];
  const stack = $("#webStack");
  if (stack) {
    stack.innerHTML = WEBS.map((w, i) => `
      <article class="wcard reveal">
        <a class="w-visual w-mock" href="${E(w.img)}" target="_blank" rel="noopener" data-cursor="Full page">
          <img src="${E(w.mock)}" alt="${E(w.title)} website mockup" loading="lazy" onerror="this.closest('.wcard').remove()">
          <span class="w-num">0${i + 1}</span>
        </a>
        <div class="w-info"><a class="w-badge" href="${E(w.link)}" ${w.link.startsWith("http") ? 'target="_blank" rel="noopener"' : ""} data-cursor="Open">View</a>
          <small>${E(w.year)}</small><h3>${E(w.title)}</h3><p>${E(w.desc)}</p>
          <div class="chips-s">${w.tags.map(t => `<span>${E(t)}</span>`).join("")}</div>
          <a class="btn btn-primary" href="${E(w.link)}" ${w.link.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>View project ↗</a>
        </div>
      </article>`).join("");
  }

  /* ---- Phone video rows (AI + UGC) ---- */
  $$(".phones[data-group]").forEach(phones => {
    const list = V.filter(v => v.group === phones.dataset.group);
    if (!list.length) { phones.closest(".show")?.remove(); return; }
    phones.innerHTML = list.map(v => `
      <div class="phone">
        <div class="pv"><video muted loop playsinline preload="none" poster="${E(v.poster)}" data-src="${E(v.src)}"></video><span class="play-ico"></span><button class="expand">Sound ⤢</button></div>
        <div class="pinfo"><b title="${E(v.title)}">${E(v.title)}</b><small>${E(v.client)}</small><em>● ${E(v.tag)}</em></div>
      </div>`).join("");
    $$(".phone", phones).forEach(ph => {
      const v = $("video", ph), pv = $(".pv", ph);
      const play = () => { if (!v.src) v.src = v.dataset.src; v.play().then(() => pv.classList.add("playing")).catch(() => {}); };
      const stop = () => { v.pause(); pv.classList.remove("playing"); };
      if (!touch) { ph.addEventListener("mouseenter", play); ph.addEventListener("mouseleave", stop); }
      else new IntersectionObserver(es => es[0].intersectionRatio > .7 ? play() : stop(), { threshold: [0, .7, 1] }).observe(ph);
      $(".expand", ph).addEventListener("click", e => { e.stopPropagation(); openVideo(v.dataset.src); });
      pv.addEventListener("click", () => openVideo(v.dataset.src));
    });
  });

  /* ---- Video modal ---- */
  const vm = $("#vmodal"), vmv = vm && $("video", vm);
  function openVideo(src) {
    if (!vm) return;
    $$("video").forEach(x => x !== vmv && x.pause());
    vmv.src = src; vm.classList.add("open"); vmv.muted = false; vmv.play().catch(() => {});
  }
  function closeVideo() { vm.classList.remove("open"); vmv.pause(); vmv.removeAttribute("src"); vmv.load(); }
  if (vm) {
    $(".vm-close", vm).onclick = closeVideo;
    vm.addEventListener("click", e => { if (e.target === vm) closeVideo(); });
    addEventListener("keydown", e => { if (e.key === "Escape" && vm.classList.contains("open")) closeVideo(); });
  }

  /* ---- Tools ---- */
  const DESIGN = [["Ai", "Illustrator", "Adobe"], ["Ps", "Photoshop", "Adobe"], ["Id", "InDesign", "Adobe"], ["Fg", "Figma", "UI & web"], ["Mj", "Midjourney", "AI images"], ["Ff", "Firefly", "Adobe AI"], ["Kr", "Krea", "AI images"], ["Ig", "Ideogram", "AI design"], ["Gm", "Gemini", "AI"], ["Cl", "Claude", "AI"], ["GP", "ChatGPT", "AI"]];
  const VIDEO = [["Pr", "Premiere Pro", "Video editing"], ["Ae", "After Effects", "Motion"], ["Dv", "DaVinci Resolve", "Edit & colour"], ["Cc", "CapCut", "Reels"], ["Fx", "Flux", "AI images"], ["Gm", "Gemini", "AI video"], ["Mj", "Midjourney", "AI visuals"], ["Ff", "Firefly", "AI video"]];
  const pill = (t, alt) => `<span class="tool ${alt ? "alt" : ""}"><i>${E(t[0])}</i><span>${E(t[1])}<small>${E(t[2])}</small></span></span>`;
  const td = $("#toolsDesign"), tv = $("#toolsVideo");
  if (td) { const h = DESIGN.map(t => pill(t)).join(""); td.innerHTML = h + h; }
  if (tv) { const h = VIDEO.map(t => pill(t, true)).join(""); tv.innerHTML = h + h; }

  /* re-run reveal for dynamically added nodes */
  const rio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); rio.unobserve(en.target); } }), { threshold: .08 });
  $$(".reveal:not(.in)").forEach(el => rio.observe(el));
})();
