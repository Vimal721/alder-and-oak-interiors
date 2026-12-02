# Alder & Oak Interiors

A responsive, multi-section website for a fictional interior design studio, built with plain HTML, CSS and JavaScript (no frameworks, no backend). It presents the studio's services, portfolio, process, client reviews and a contact form in a clean, professional layout that works from large desktops down to small phones.

**Live demo:** https://vimal721.github.io/alder-and-oak-interiors/

> Concept project: the business, projects, reviews and contact details are sample content.

## Features

- Fixed header with active-section highlighting and a slide-in mobile menu with blurred backdrop
- Auto-playing hero slider with fixed-size text panel and keyboard-accessible controls
- Scroll-reveal animations and animated statistics counters (respects `prefers-reduced-motion`)
- Services, "Why us", process timeline and FAQ sections
- Portfolio with a swipeable featured slider and a room-type filter
- Client reviews slider with large left/right click areas
- Contact form with client-side validation, ready to connect to Formspree
- Fully responsive layout, tuned separately for desktop, tablet and mobile

## Tech stack

| Area            | Details                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------ |
| Markup          | Semantic HTML5, ARIA labels                                                                |
| Styling         | CSS3: custom properties (design tokens), Grid, Flexbox, media queries                      |
| Behaviour       | Vanilla JavaScript (ES6): IntersectionObserver, scroll-snap sliders, data-driven rendering |
| Fonts and icons | Google Fonts (Marcellus SC, Poppins), Font Awesome                                         |
| Images          | Unsplash                                                                                   |

## Project structure

```
alder-and-oak-interiors/
├── index.html          Page structure
├── css/
│   └── styles.css      Design tokens, layout, components, responsive rules
├── js/
│   ├── data.js         All editable content (text, services, projects, reviews, FAQ)
│   └── main.js         Behaviour: navigation, sliders, filters, reveal, form
├── assets/
│   └── images/         Optional local images
└── README.md
```

Content is kept separate from logic: to rebrand the site for another business, edit `js/data.js` and the colour variables at the top of `css/styles.css`.

## Run locally

No build step is needed.

1. Clone or download this repository
2. Open `index.html` in a browser

## Contact form

The form validates input in the browser. To receive enquiries by email, create a free form at [formspree.io](https://formspree.io) and paste its endpoint into `FORM_ENDPOINT` in `js/data.js`.

## Deployment

The site is a static folder and can be hosted on GitHub Pages, Netlify or Vercel.

## Credits

Photography from [Unsplash](https://unsplash.com). Icons by [Font Awesome](https://fontawesome.com).




/* ==========================================================================
   Alder & Oak Interiors - styles.css
   1. Design tokens      6. Services + Why us     11. FAQ + Contact + Footer
   2. Base + typography  7. Portfolio + Slider    12. Scroll reveal + hover + cursor
   3. Layout + buttons   8. Process               13. Responsive
   4. Header + nav       9. Reviews
   5. Hero + About      10. CTA banner
   ========================================================================== */

/* ===== 1. Design tokens ===== */
:root {
  --plaster: #F2F1ED;      /* page background */
  --moss: #1F2B25;         /* dark surfaces + text */
  --lichen: #E1E6DE;       /* tinted section */
  --brass: #B38B4D;        /* accent */
  --ink-soft: #4C5A52;     /* secondary text */
  --heading: #8C6420;      /* gold headings on light backgrounds (deeper, so they stay readable) */
  --heading-bright: #F2C14E; /* gold headings on dark backgrounds and photos */
  --green: #2E5E47;        /* main titles on white / light backgrounds */
  --leaf: #A9DDB8;         /* hero heading, readable on dark image */
  --gold: #E3C48D;         /* icon colour on dark circles */

  --font-display: "Marcellus SC", Georgia, serif;
  --font-body: "Poppins", system-ui, sans-serif;

  --radius: 4px;
  --header-h: 76px;
  --ease: cubic-bezier(.22, .61, .36, 1);
  --cursor-hover: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Ccircle cx='16' cy='16' r='9' fill='rgba(179,139,77,.25)' stroke='%23B38B4D' stroke-width='2'/%3E%3Ccircle cx='16' cy='16' r='2.5' fill='%23B38B4D'/%3E%3C/svg%3E") 16 16, pointer;
}

/* ===== 2. Base + typography ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0;  -webkit-tap-highlight-color: transparent;}
html { scroll-behavior: smooth; overflow-x: hidden; }
body { font: 400 1rem/1.7 var(--font-body); color: var(--moss); background: var(--plaster); -webkit-font-smoothing: antialiased; overflow-x: hidden; max-width: 100vw; }
img { display: block; max-width: 100%; }
a { color: inherit; text-decoration: none; }
ul, ol { list-style: none; padding: 0; }
:focus-visible { outline: 2px solid var(--brass); outline-offset: 3px; }

h1, h2, h3 { font-family: var(--font-display); font-weight: 400; line-height: 1.25; letter-spacing: .02em; font-synthesis: none; }
.section__title { font-size: clamp(1.8rem, 4vw, 2.8rem); max-width: 26ch; margin-bottom: 1rem; color: var(--heading); }
.section__lead { color: var(--ink-soft); max-width: 52ch; margin-bottom: 3rem; }
.subhead { font-size: 2rem; margin-top: 1.75rem; color: var(--green); }

-webkit-tap-highlight

/* Marcellus SC has one weight, so a thin stroke makes every heading look bold */
h1, h2, h3, .stats dt { -webkit-text-stroke: .6px currentColor; }

/* Main titles on white backgrounds are green (Why us, Process, Reviews too) */
#about .section__title, #portfolio .section__title, #why .section__title, #process .section__title, #testimonials .section__title { color: var(--green); }


/* ===== 3. Layout + buttons ===== */
.container { width: min(1180px, 100% - 2.5rem); margin-inline: auto; }
.section { padding: clamp(4.5rem, 9vw, 8rem) 0; overflow-x: clip; }
/* Nav click: on wide screens the section is pulled up so its heading lands right under the header, exactly like on mobile (padding is unchanged) */
.section[id] { scroll-margin-top: calc(4.5rem - clamp(4.5rem, 9vw, 8rem)); }

.section--dark { background: var(--moss); color: var(--plaster); }
.section--tint { background: var(--lichen); }
.section--dark .section__title { color: var(--heading-bright); }
.section--dark .section__lead { color: #B9C3BC; }
.grid { display: grid; gap: 1.5rem; }

.btn { display: inline-block; padding: .9rem 1.6rem; border-radius: var(--radius); font-family: inherit; font-size: 1rem; font-weight: 500; border: 1px solid transparent; cursor: pointer; transition: background .25s, color .25s, border-color .25s; }
.btn--light { background: var(--plaster); color: var(--moss); }
.btn--light:hover { background: var(--brass); color: #fff; }
.btn--ghost { border-color: rgba(255,255,255,.55); color: #fff; }
.btn--ghost:hover { background: rgba(255,255,255,.14); }

/* ===== 4. Header + navigation ===== */
.header { position: fixed; inset: 0 0 auto; height: var(--header-h); z-index: 50; color: #fff; background: var(--moss); box-shadow: 0 1px 0 rgba(255,255,255,.08); transition: box-shadow .3s; }
.header.is-solid { box-shadow: 0 6px 24px rgba(0,0,0,.18); }
.header__inner { display: flex; align-items: center; justify-content: space-between; height: 100%; }
.logo { font-family: var(--font-display); font-size: 1.4rem; font-weight: 400; }
.nav__list { display: flex; align-items: center; gap: 2rem; }
.nav__link { position: relative; padding-block: .3rem; font-size: .9rem; }
.nav__link:not(.nav__link--cta)::after { content: ""; position: absolute; left: 0; bottom: 0; width: 100%; height: 1px; background: var(--brass); transform: scaleX(0); transform-origin: left; transition: transform .3s var(--ease); }
.nav__link:hover::after, .nav__link.is-active::after { transform: scaleX(1); }
.nav__link--cta { padding: .6rem 1.1rem; border-radius: var(--radius); background: var(--brass); font-weight: 500; }
.menu-btn { display: none; padding: .5rem; border: 0; background: none; color: inherit; font-size: 1.5rem; cursor: pointer; }

.nav-overlay { position: fixed; inset: var(--header-h) 0 0 0; z-index: 45; background: rgba(15,22,18,.35); backdrop-filter: blur(5px); -webkit-backdrop-filter: blur(5px); opacity: 0; visibility: hidden; transition: opacity .35s, visibility .35s; }
.nav-overlay.is-open { opacity: 1; visibility: visible; }

/* ===== 5. Hero + About ===== */
.hero { --title-lines: 2; --text-lines: 2; position: relative; min-height: 100svh; display: flex; align-items: flex-end; color: #fff; overflow: hidden; background: var(--moss); }
.hero__slides, .hero__slide { position: absolute; inset: 0; }
.hero__slide { opacity: 0; transition: opacity 1.2s var(--ease); }
.hero__slide.is-active { opacity: 1; }
.hero__slide img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.08); transition: transform 8s linear; }
.hero__slide.is-active img { transform: scale(1); }
.hero__slides::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(20,28,24,.55), rgba(20,28,24,.3) 40%, rgba(20,28,24,.85)); }
.hero__content { position: relative; z-index: 2; padding-bottom: 8rem; }
.hero__box { width: min(640px, 100%); padding: 2.2rem 2.4rem; border-left: 3px solid var(--brass); border-radius: var(--radius); background: rgba(16,24,19,.42); backdrop-filter: blur(5px); -webkit-backdrop-filter: blur(5px); }
.hero__title { min-height: calc(1.2em * var(--title-lines)); margin-bottom: 1rem; font-size: clamp(1.7rem, 4vw, 2.8rem); color: var(--heading-bright); }
.hero__text { max-width: 46ch; min-height: calc(1.65em * var(--text-lines)); margin-bottom: 2rem; font-size: 1.05rem; color: #E6EAE5; }
.hero__title, .hero__text { transition: opacity .5s, transform .5s var(--ease); }
.hero.is-changing .hero__title, .hero.is-changing .hero__text { opacity: 0; transform: translateY(12px); }
.hero__actions { display: flex; flex-wrap: wrap; gap: .9rem; }
.hero__controls { position: absolute; z-index: 2; right: max(1.25rem, calc((100% - 1180px) / 2)); bottom: 2.5rem; display: flex; align-items: center; gap: 1rem; }
.hero__arrow { width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,.5); background: transparent; color: #fff; cursor: pointer; transition: background .25s; }
.hero__arrow:hover { background: rgba(255,255,255,.18); }
.hero__dots { display: flex; gap: .5rem; }
.hero__dots button { width: 28px; height: 3px; padding: 0; border: 0; background: rgba(255,255,255,.4); cursor: pointer; }
.hero__dots button.is-active { background: var(--brass); }

.about { display: grid; grid-template-columns: 1fr 1.1fr; gap: clamp(2rem, 6vw, 5rem); align-items: center; }
.about__media img { width: 100%; aspect-ratio: 4/5; object-fit: cover; border-radius: var(--radius); background: var(--lichen); }
.about__body p { max-width: 56ch; margin-bottom: 1rem; color: var(--ink-soft); }

.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 2.5rem; padding-top: 2rem; border-top: 1px solid rgba(31,43,37,.18); }
.stats div { display: flex; flex-direction: column; justify-content: space-between; gap: .4rem; }
.stats dt { order: 1; font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3rem); font-weight: 400; line-height: 1; color: var(--heading); }
.stats dt::after { content: attr(data-suffix); color: var(--brass); }
.stats dd { font-size: .95rem; font-weight: 500; line-height: 1.3; color: var(--moss); }

/* ===== 6. Services + Why us ===== */
.grid--services { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
.service { border: 1px solid rgba(242,241,237,.16); border-radius: var(--radius); overflow: hidden; }
.service:hover { border-color: var(--brass); }
.service__img { aspect-ratio: 16/10; overflow: hidden; background: linear-gradient(135deg, #2c3b33, #46574d); }
.service__img img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s var(--ease); }
.service:hover .service__img img { transform: scale(1.06); }
.service__body { padding: 1.6rem; }
.service__body > i { margin-bottom: .8rem; font-size: 1.4rem; color: var(--brass); }
.service h3 { margin-bottom: .5rem; font-size: 1.5rem; color: var(--heading-bright); }
.service p { margin-bottom: 1rem; font-size: 1rem; color: #B9C3BC; }
.service li { position: relative; padding-left: 1.4rem; font-size: .95rem; color: #D5DCD5; }
.service li::before { content: "\f00c"; position: absolute; left: 0; top: .35rem; font: 900 .75rem "Font Awesome 6 Free"; color: var(--brass); }

.grid--why { grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 2rem; margin-top: 3rem; }
.why i { margin-bottom: 1rem; font-size: 1.6rem; color: var(--brass); }
.why h3 { margin-bottom: .5rem; font-size: 1.4rem; color: var(--heading); }
.why p { font-size: 1rem; color: var(--ink-soft); }

/* ===== 7. Portfolio + Slider (shared by projects and reviews) ===== */
.filters { display: flex; flex-wrap: wrap; gap: .6rem; margin: .75rem 0 1rem; }
.filters button { padding: .55rem 1.1rem; border-radius: 999px; border: 1px solid rgba(31,43,37,.3); background: transparent; font: inherit; font-size: .95rem; color: var(--moss); cursor: pointer; transition: background .25s, color .25s; }
.filters button.is-active, .filters button:hover { background: var(--moss); color: var(--plaster); }
.grid--projects { grid-template-columns: repeat(3, 1fr); gap: .75rem; }
#portfolio .section__lead { margin-bottom: 1rem; }
.project { position: relative; overflow: hidden; aspect-ratio: 4/5; border-radius: var(--radius); background: var(--lichen); transition: box-shadow .3s; }
.project:hover { box-shadow: 0 14px 34px rgba(31,43,37,.22); }
.project img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s var(--ease); }
.project:hover img { transform: scale(1.06); }
.project__info { position: absolute; inset: auto 0 0; padding: .7rem 1rem .8rem; color: #fff; background: rgba(16,24,19,.72); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); }
.project__info h3 { margin-bottom: .1rem; line-height: 1.2; font-size: 1.35rem; font-weight: 400; color: var(--heading-bright); text-shadow: 0 1px 8px rgba(0,0,0,.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.project__info span { display: block; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: .9rem; font-weight: 500; line-height: 1.35; color: #fff; }
.project.is-hidden { display: none; }

.slider { position: relative; }
.slider__track { display: flex; gap: .75rem; padding-bottom: 0; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.slider__track::-webkit-scrollbar { display: none; }
.slider__track > * { flex: 0 0 min(420px, 84%); scroll-snap-align: start; }
.slider__btn { position: absolute; top: 50%; z-index: 2; translate: 0 -50%; width: 48px; height: 48px; border-radius: 50%; border: 0; background: var(--plaster); color: var(--moss); box-shadow: 0 6px 20px rgba(0,0,0,.25); cursor: pointer; transition: background .25s, color .25s; }
.slider__btn:hover { background: var(--brass); color: #fff; }
.slider__prev { left: -.6rem; }
.slider__next { right: -.6rem; }

/* Edge variant (reviews): the whole left and right edge is a click target */
.slider--edge .slider__btn { top: 0; bottom: 0; z-index: 3; translate: none; width: 44px; height: auto; border-radius: 0; box-shadow: none; background: none; font-size: 1.2rem; }
.slider--edge .slider__prev { left: 0; background: linear-gradient(90deg, rgba(242,241,237,.92) 40%, transparent); }
.slider--edge .slider__next { right: 0; background: linear-gradient(270deg, rgba(242,241,237,.92) 40%, transparent); }
.slider--edge .slider__btn:hover { color: var(--brass); }

/* ===== 8. Process timeline ===== */
.steps { display: grid; grid-template-columns: repeat(5, 1fr); gap: 1.5rem; margin-top: 3.5rem; counter-reset: step; }
.steps li { position: relative; counter-increment: step; }
.step__icon { position: relative; z-index: 1; display: grid; place-items: center; width: 68px; height: 68px; margin-bottom: 1.2rem; border-radius: 50%; background: var(--moss); color: var(--gold); font-size: 1.4rem; transition: background .3s, color .3s; }
.step__icon::after { content: counter(step); position: absolute; top: -4px; right: -4px; width: 24px; height: 24px; border-radius: 50%; background: var(--brass); color: #fff; font: 700 .75rem/24px var(--font-body); text-align: center; }
.steps li:hover .step__icon { background: var(--brass); color: #fff; }
.steps li:not(:last-child)::after { content: ""; position: absolute; top: 34px; left: 68px; right: -1.5rem; border-top: 2px dashed rgba(31,43,37,.35); }
.steps h3 { margin-bottom: .5rem; font-size: 1.4rem; color: var(--heading); }
.steps p { font-size: 1rem; color: var(--ink-soft); }

/* ===== 9. Reviews ===== */
#reviewTrack { padding: 1rem 44px 1.5rem; scroll-padding-inline: 44px; }
.review { display: flex; flex-direction: column; gap: 1.2rem; padding: 2rem; border-radius: var(--radius); background: #fff; box-shadow: 0 10px 30px rgba(31,43,37,.08); }
.review:hover { box-shadow: 0 16px 36px rgba(31,43,37,.14); }
.review__stars { color: var(--brass); letter-spacing: .15em; }
.review blockquote { flex: 1; font-size: 1rem; line-height: 1.7; }
.review footer { display: flex; align-items: flex-start; gap: .9rem; min-height: 4.2rem; }
.review footer div { min-width: 0; }
.review footer strong { display: block; line-height: 1.3; }
.review footer span:not(.review__avatar) { display: block; font-size: .9rem; line-height: 1.35; color: var(--ink-soft); }
.review__avatar { flex: 0 0 46px; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; background: var(--moss); color: var(--plaster); font-size: .9rem; font-weight: 700; line-height: 1; letter-spacing: .02em; }

/* ===== 10. CTA banner ===== */
.cta { padding: clamp(5rem, 11vw, 9rem) 0; overflow-x: clip; text-align: center; color: #fff; background: linear-gradient(rgba(20,28,24,.72), rgba(20,28,24,.72)), url("https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=70") center / cover fixed, var(--moss); }
.cta h2 { max-width: 20ch; margin: 0 auto 1rem; font-size: clamp(1.8rem, 4.5vw, 3rem); color: var(--heading-bright); }
.cta p { max-width: 46ch; margin: 0 auto 2rem; color: #E6EAE5; }

/* ===== 11. FAQ + Contact + Footer ===== */
.faq-wrap { display: grid; grid-template-columns: 1fr 1.4fr; gap: clamp(2rem, 6vw, 5rem); align-items: start; }
.faq { padding: 1.2rem 0; border-bottom: 1px solid rgba(31,43,37,.22); }
.faq summary { display: flex; justify-content: space-between; gap: 1rem; font-size: 1.1rem; font-weight: 500; list-style: none; }
.faq summary::after { content: "+"; font-size: 1.5rem; line-height: 1; color: var(--brass); transition: transform .3s; }
.faq[open] summary::after { transform: rotate(45deg); }
.faq p { max-width: 60ch; margin-top: .8rem; color: var(--ink-soft); }

.contact { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem, 6vw, 5rem); }
.contact__list { display: grid; gap: 1rem; }
.contact__list i { width: 1.5rem; color: var(--brass); }
.form { display: grid; gap: 1.1rem; }
.form label { display: grid; gap: .4rem; font-size: .95rem; color: #D5DCD5; }
.form input, .form select, .form textarea { padding: .8rem 1rem; border-radius: var(--radius); border: 1px solid rgba(242,241,237,.25); background: rgba(255,255,255,.05); color: var(--plaster); font: inherit; }
.form select option { color: var(--moss); }
.form input.is-invalid, .form textarea.is-invalid { border-color: #E07A6B; }
.form button { justify-self: start; }
.form__status { min-height: 1.5rem; font-size: .95rem; }

.footer { padding: 1.8rem 0; overflow-x: clip; background: #17201B; color: #B9C3BC; font-size: .95rem; }
.footer__inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1rem; }
.socials { display: flex; gap: 1.2rem; font-size: 1.1rem; }
.socials a:hover { color: var(--brass); }

/* ===== 12. Scroll reveal + hover feedback + cursor ===== */
/* Reveal only applies when JS is running (main.js adds .js to <html>) */
.js .reveal { opacity: 0; transform: translateX(var(--x, 0)); transition: opacity .9s var(--ease), transform .9s var(--ease), translate .3s var(--ease), box-shadow .3s, border-color .3s; transition-delay: var(--d, 0ms); }
.js .reveal:nth-child(odd) { --x: -70px; }
.js .reveal:nth-child(even) { --x: 70px; }
.js .reveal.is-in { opacity: 1; transform: none; }

/* Hover lift uses the independent `translate` property, so it never clashes with reveal */
.why, .review, .service { transition: translate .3s var(--ease), box-shadow .3s, border-color .3s; }
.why:hover, .review:hover, .service:hover { translate: 0 -4px; }

main { cursor: default; }
input, textarea { cursor: text; }
a, button, select, summary, .project, .service, .why, .review, .steps li, .stats div { cursor: var(--cursor-hover); }

/* ===== 13. Responsive ===== */
@media (max-width: 960px) {
  .grid--projects { grid-template-columns: repeat(2, 1fr); }
  .about, .contact, .faq-wrap { grid-template-columns: 1fr; }
  .about__media img { aspect-ratio: 16/11; }
}

@media (max-width: 900px) {
  .steps { grid-template-columns: 1fr; gap: 2rem; }
  .steps li { min-height: 68px; padding-left: 92px; }
  .step__icon { position: absolute; top: 0; left: 0; margin: 0; }
  .steps li:not(:last-child)::after { top: 68px; bottom: -2rem; left: 33px; right: auto; border-top: 0; border-left: 2px dashed rgba(31,43,37,.35); }
}

@media (max-width: 860px) {
  .menu-btn { display: block; }
  .nav { position: fixed; top: var(--header-h); right: 0; bottom: 0; width: max(40vw, 250px); max-width: 100%; padding: 2rem 1.5rem; background: var(--moss); box-shadow: -14px 0 30px rgba(0,0,0,.28); transform: translateX(100%); visibility: hidden; transition: transform .4s var(--ease), visibility 0s .4s; }
  .nav.is-open { transform: none; visibility: visible; transition: transform .4s var(--ease), visibility 0s; }
  .nav__list { flex-direction: column; align-items: flex-start; gap: 1.3rem; font-size: 1.1rem; }
  .nav__link--cta { text-align: center; font-size: 1rem; }
}

@media (max-width: 600px) {
  /* Hero: lighter panel so the photo stays visible */
  .hero { --title-lines: 2; --text-lines: 3; }
  .hero__content { padding-bottom: 7.5rem; }
  .hero__box { padding: 1.1rem 1.2rem; background: rgba(16,24,19,.4); backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px); }
  .hero__slides::after { background: linear-gradient(180deg, rgba(20,28,24,.4) 0%, rgba(20,28,24,0) 30%, rgba(20,28,24,.55) 60%, rgba(20,28,24,.9) 100%); }
  .hero__title { margin-bottom: .6rem; font-size: 1.55rem; text-shadow: 0 2px 14px rgba(0,0,0,.6); }
  .hero__text { margin-bottom: 1.4rem; font-size: .9rem; text-shadow: 0 1px 10px rgba(0,0,0,.6); }
  .hero__actions { gap: .6rem; }
  .hero__actions .btn { padding: .75rem 1.1rem; font-size: .95rem; }
  .hero__controls { left: 1.25rem; right: auto; }

  /* Stats stay on one aligned row */
  .stats { gap: .6rem; }
  .stats dt { font-size: 1.9rem; }
  .stats dd { font-size: .74rem; }

  /* Services and why-us: two per row */
  .grid--services { grid-template-columns: repeat(2, 1fr); gap: .9rem; }
  .service__body { padding: 1rem; }
  .service__body > i { margin-bottom: .5rem; font-size: 1.1rem; }
  .service h3 { font-size: 1.15rem; }
  .service p { margin: 0; font-size: .85rem; }
  .service ul { display: none; }
  .grid--why { grid-template-columns: repeat(2, 1fr); gap: 1.4rem .9rem; margin-top: 2rem; }
  .why i { margin-bottom: .6rem; font-size: 1.3rem; }
  .why h3 { font-size: 1.1rem; }
  .why p { font-size: .85rem; }

  /* Projects: two cards visible in slider and grid */
  .grid--projects { grid-template-columns: repeat(2, 1fr); gap: .7rem; }
  #featuredTrack { gap: .7rem; }
  #featuredTrack > * { flex-basis: calc((100% - .7rem) / 2); }
  .project__info { padding: .5rem .7rem .6rem; }
  .project__info h3 { font-size: .9rem; letter-spacing: 0; }
  .subhead { font-size: 1.6rem; }
  .project__info span { font-size: .78rem; }

  /* Sliders and CTA */
  .slider__prev { left: .2rem; }
  .slider__next { right: .2rem; }
  .slider--edge .slider__btn { width: 36px; font-size: 1rem; }
  #reviewTrack { padding-inline: 36px; scroll-padding-inline: 36px; }
  .cta { background-attachment: scroll; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition-duration: .01ms !important; }
  html { scroll-behavior: auto; }
}