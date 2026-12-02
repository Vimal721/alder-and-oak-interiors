document.documentElement.classList.add("js");
/* Main behaviour. Content comes from data.js. */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Small helper: render an array of objects into a container */
const render = (el, items, template) => { el.innerHTML = items.map(template).join(""); };

/* ---------- Header: solid on scroll, mobile menu, active link ---------- */
function initHeader() {
  const header = $("#header"), nav = $("#nav"), btn = $("#menuBtn");
  const onScroll = () => header.classList.toggle("is-solid", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const setMenu = open => {
    nav.classList.toggle("is-open", open);
    $("#navOverlay").classList.toggle("is-open", open);
    header.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open);
    btn.innerHTML = `<i class="fa-solid ${open ? "fa-xmark" : "fa-bars"}"></i>`;
    document.body.style.overflow = open ? "hidden" : "";
  };
  btn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $("#navOverlay").addEventListener("click", () => setMenu(false));
  $$(".nav__link").forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

  const links = $$(".nav__link:not(.nav__link--cta)");
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === `#${e.target.id}`));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => io.observe(s));
}

/* ---------- Hero slider ---------- */
function initHero() {
  const hero = $("#home"), wrap = $("#heroSlides"), dots = $("#heroDots");
  let index = 0, timer;

  render(wrap, SLIDES, (s, i) => `<div class="hero__slide"><img src="${s.image}" alt="" ${i ? 'loading="lazy"' : ""}></div>`);
  render(dots, SLIDES, (_, i) => `<button aria-label="Go to slide ${i + 1}"></button>`);
  const slides = $$(".hero__slide"), dotBtns = $$("button", dots);

  const show = n => {
    index = (n + SLIDES.length) % SLIDES.length;
    hero.classList.add("is-changing");
    setTimeout(() => {
      $("#heroTitle").textContent = SLIDES[index].title;
      $("#heroText").textContent = SLIDES[index].text;
      hero.classList.remove("is-changing");
    }, prefersReducedMotion ? 0 : 350);
    slides.forEach((s, i) => s.classList.toggle("is-active", i === index));
    dotBtns.forEach((d, i) => d.classList.toggle("is-active", i === index));
  };
  const restart = () => { clearInterval(timer); if (!prefersReducedMotion) timer = setInterval(() => show(index + 1), 7000); };

  $("#prevSlide").addEventListener("click", () => { show(index - 1); restart(); });
  $("#nextSlide").addEventListener("click", () => { show(index + 1); restart(); });
  dotBtns.forEach((d, i) => d.addEventListener("click", () => { show(i); restart(); }));

  $("#heroTitle").textContent = SLIDES[0].title; $("#heroText").textContent = SLIDES[0].text;
  slides[0].classList.add("is-active"); dotBtns[0].classList.add("is-active");
  restart();
}

/* ---------- Stats with count-up ---------- */
function initStats() {
  const el = $("#stats");
  render(el, STATS, s => `<div><dt data-target="${s.value}" data-suffix="${s.suffix}">0</dt><dd>${s.label}</dd></div>`);
  const run = node => {
    const target = +node.dataset.target;
    if (prefersReducedMotion) { node.textContent = target; return; }
    const start = performance.now(), dur = 1400;
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      node.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries, obs) => entries.forEach(e => {
    if (e.isIntersecting) { $$("dt", el).forEach(run); obs.disconnect(); }
  }), { threshold: .6 });
  io.observe(el);
}

/* ---------- Services, why-us, process, FAQ ---------- */
function initContent() {
  render($("#servicesGrid"), SERVICES, s => `
    <article class="service reveal">
      <div class="service__img"><img src="${s.image}" alt="${s.title}" loading="lazy" onerror="this.remove()"></div>
      <div class="service__body">
        <i class="fa-solid ${s.icon}" aria-hidden="true"></i><h3>${s.title}</h3><p>${s.text}</p>
        <ul>${s.points.map(p => `<li>${p}</li>`).join("")}</ul>
      </div>
    </article>`);
  render($("#whyGrid"), WHY, w => `<div class="why reveal"><i class="fa-solid ${w.icon}" aria-hidden="true"></i><h3>${w.title}</h3><p>${w.text}</p></div>`);
  render($("#steps"), STEPS, s => `<li class="reveal"><span class="step__icon"><i class="fa-solid ${s.icon}" aria-hidden="true"></i></span><h3>${s.title}</h3><p>${s.text}</p></li>`);
  render($("#faqList"), FAQS, f => `<details class="faq reveal"><summary>${f.q}</summary><p>${f.a}</p></details>`);
}

/* ---------- Reusable slider: scroll-snap track + arrows + optional autoplay ---------- */
function initSlider(root, autoMs = 0) {
  const track = $(".slider__track", root);
  const step = () => track.firstElementChild.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
  const go = dir => {
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    if (dir > 0 && atEnd) track.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && track.scrollLeft <= 4) track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
    else track.scrollBy({ left: dir * step(), behavior: "smooth" });
  };
  $(".slider__prev", root).addEventListener("click", () => go(-1));
  $(".slider__next", root).addEventListener("click", () => go(1));
  if (autoMs && !prefersReducedMotion) {
    let timer = setInterval(() => go(1), autoMs);
    root.addEventListener("mouseenter", () => clearInterval(timer));
    root.addEventListener("mouseleave", () => { timer = setInterval(() => go(1), autoMs); });
  }
}

/* ---------- Portfolio: featured slider + filterable grid ---------- */
const projectCard = p => `
  <article class="project" data-cat="${p.category}">
    <img src="${p.image}" alt="${p.title}, ${p.meta}" loading="lazy" onerror="this.remove()">
    <div class="project__info"><h3>${p.title}</h3><span>${p.meta}</span></div>
  </article>`;

function initPortfolio() {
  const grid = $("#projectsGrid"), filters = $("#filters");
  render($("#featuredTrack"), PROJECTS.slice(0, 6), projectCard);
  initSlider($("#featured"), 6000);

  const cats = ["All", ...new Set(PROJECTS.map(p => p.category))];
  render(filters, cats, (c, i) => `<button class="${i ? "" : "is-active"}" data-cat="${c}">${c}</button>`);
  render(grid, PROJECTS, projectCard);
  filters.addEventListener("click", e => {
    const btn = e.target.closest("button"); if (!btn) return;
    $$("button", filters).forEach(b => b.classList.toggle("is-active", b === btn));
    $$(".project", grid).forEach(card => card.classList.toggle("is-hidden", btn.dataset.cat !== "All" && card.dataset.cat !== btn.dataset.cat));
  });
}

/* ---------- Reviews slider ---------- */
function initReviews() {
  const initials = name => name.split(" ").map(w => w[0]).join("").slice(0, 2);
  render($("#reviewTrack"), TESTIMONIALS, t => `
    <article class="review">
      <div class="review__stars" aria-label="5 out of 5 stars">${'<i class="fa-solid fa-star"></i>'.repeat(5)}</div>
      <blockquote>&ldquo;${t.quote}&rdquo;</blockquote>
      <footer><span class="review__avatar">${initials(t.name)}</span>
        <div><strong>${t.name}</strong><span>${t.role}, ${t.project}</span></div></footer>
    </article>`);
  initSlider($("#reviews"), 5000);
}

/* ---------- Scroll reveal: elements slide in from alternating sides ---------- */
function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window) || prefersReducedMotion) { items.forEach(el => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries, obs) => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); }
  }), { threshold: .12 });
  items.forEach((el, i) => { el.style.setProperty("--d", `${(i % 3) * 110}ms`); io.observe(el); });
}

/* ---------- Contact form (validation + optional Formspree) ---------- */
function initForm() {
  const form = $("#contactForm"), status = $("#formStatus");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const fields = $$("[required]", form);
    let valid = true;
    fields.forEach(f => {
      const ok = f.type === "email" ? /^\S+@\S+\.\S+$/.test(f.value) : f.value.trim().length > 1;
      f.classList.toggle("is-invalid", !ok); valid &&= ok;
    });
    if (!valid) { status.textContent = "Please fill in your name, a valid email and a message."; return; }

    status.textContent = "Sending your enquiry...";
    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error("Request failed");
      }
      form.reset();
      status.textContent = "Thank you. We will reply within one working day.";
    } catch {
      status.textContent = "Something went wrong. Please call us or email directly.";
    }
  });
}

/* ---------- Boot: each feature is isolated so one failure never blanks the page ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  [initHeader, initHero, initStats, initContent, initPortfolio, initReviews, initForm, initReveal]
    .forEach(fn => { try { fn(); } catch (err) { console.error(`${fn.name} failed:`, err); } });
});
