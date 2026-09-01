# Pooja Maulekhi — Developer Portfolio

My personal portfolio site. **Live at [poojamaulekhi.github.io](https://poojamaulekhi.github.io)**

Built with plain HTML, CSS and JavaScript — no frameworks, no build step, no dependencies.

## About me

Junior Software Developer based in Chandigarh, India, working with the **MERN stack**
(MongoDB, Express.js, React.js, Node.js).

- 📧 poojamaulekhi7@gmail.com
- 💼 [LinkedIn](https://linkedin.com/in/pooja-maulekhi-3180b6314)
- 💻 [GitHub](https://github.com/PoojaMaulekhi)

## Sections

Hero · Currently · About · Skills · Projects · Achievements · Experience & Education · Contact

## Features

- Dark / light theme, remembered between visits
- Typing effect, animated photo ring and floating tech chips
- Scroll-spy navigation, scroll progress bar, reveal-on-scroll animations
- Animated stat counters and skill proficiency bars
- Validated contact form that opens the visitor's email client
- Fully responsive, with a mobile menu; respects `prefers-reduced-motion`

## Structure

```
├── index.html            all page content
└── assets/
    ├── css/style.css     styling and theme colors
    ├── js/main.js        theme toggle, typing, animations, form
    ├── img/profile.jpg   profile photo
    └── resume.pdf        downloadable CV
```

## Run locally

Open `index.html` in a browser, or serve it:

```bash
python -m http.server 5500     # http://localhost:5500
```

## Editing

- **Colors** — change `--brand` and `--brand-2` at the top of `assets/css/style.css`.
- **Typing lines** — edit `CONFIG.roles` in `assets/js/main.js`.
- **Contact email** — edit `CONFIG.email` in `assets/js/main.js` and the links in `index.html`.

## Deployment

Hosted free on **GitHub Pages** from the `main` branch.
Any push to `main` updates the live site within a minute.
