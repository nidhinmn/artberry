/* ============================================================
   ARTBERRY — interactions
   ============================================================ */
(() => {
  // WhatsApp number in international format, digits only (+91 88916 15271)
  const WA_NUMBER = "918891615271";
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  const products = window.ARTBERRY_PRODUCTS || [];
  const grid = document.getElementById("productGrid");
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const enquiry = (p) => `Hi Artberry! I'm interested in "${p.name}" (${p.category}${p.price ? `, ${p.price}` : ""}). Is it available?`;

  /* ---------- Render products ---------- */
  grid.innerHTML = products.map((p, i) => `
    <article class="card" data-cat="${esc(p.category)}" style="animation-delay:${(i % 4) * 70}ms">
      <button class="card__media" type="button" data-index="${i}" aria-label="Quick view: ${esc(p.name)}">
        ${p.tag ? `<span class="card__tag">${esc(p.tag)}</span>` : ""}
        <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />
      </button>
      <div class="card__body">
        <span class="card__cat">${esc(p.category)}</span>
        <h3 class="card__title">${esc(p.name)}</h3>
        <p class="card__medium">${esc(p.medium)}</p>
        <div class="card__foot">
          <span class="card__price">${esc(p.price)}</span>
          <a class="card__wa" href="${waLink(enquiry(p))}" target="_blank" rel="noopener">
            <svg class="ico" aria-hidden="true"><use href="#i-wa"/></svg> Enquire
          </a>
        </div>
      </div>
    </article>`).join("");

  /* ---------- Filters ---------- */
  const filterBtns = document.querySelectorAll("#filters .chip");
  filterBtns.forEach((btn) => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    filterBtns.forEach((b) => { const on = b === btn; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", on); });
    grid.querySelectorAll(".card").forEach((card) => {
      const show = f === "all" || card.dataset.cat === f;
      card.hidden = !show;
      if (show) { card.style.animation = "none"; card.offsetHeight; card.style.animation = ""; }
    });
  }));

  /* ---------- Quick view modal ---------- */
  const modal = document.getElementById("modal");
  const $ = (id) => document.getElementById(id);
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".card__media");
    if (!btn) return;
    const p = products[+btn.dataset.index];
    $("modalImg").src = p.image; $("modalImg").alt = p.name;
    $("modalCat").textContent = p.category;
    $("modalTitle").textContent = p.name;
    $("modalMedium").textContent = p.medium || "";
    $("modalDesc").textContent = p.description || "";
    $("modalPrice").textContent = p.price || "";
    $("modalWa").href = waLink(enquiry(p));
    modal.showModal();
  });
  $("modalClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  /* ---------- Generic WhatsApp links ---------- */
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = waLink(a.dataset.wa);
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- Contact form -> WhatsApp ---------- */
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, topic, message } = Object.fromEntries(new FormData(form));
    if (!name.trim() || !message.trim()) {
      $("formError").textContent = "Please add your name and a short message.";
      return;
    }
    $("formError").textContent = "";
    const text = `Hi Artberry! I'm ${name.trim()}.\nInterested in: ${topic}\n\n${message.trim()}`;
    window.open(waLink(text), "_blank", "noopener");
  });

  /* ---------- Nav: scroll state + mobile menu ---------- */
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  document.querySelectorAll("#navLinks a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    io.observe(el);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
