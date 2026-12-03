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
