# Firdavs Asadov — About Me / Portfolio

A modern, multilingual personal portfolio website built as a pure static site
(HTML + CSS + vanilla JS — no build step required).

🔗 **Live:** enable GitHub Pages (see below) → `https://firdavsasadov.github.io/aboutme/`

## ✨ Features

- **Trilingual** — O'zbek 🇺🇿 · Русский 🇷🇺 · English 🇬🇧 (instant switch, remembers your choice)
- **Dark / Light theme** toggle (remembers your choice, respects system preference)
- **Modern design** — violet/cyan gradients, glassmorphism, animated background
- **Animations** — scroll reveals, typewriter role text, animated counters
- **Sections** — Hero · About · Experience timeline · Projects · Skills · Contact
- **Fully responsive** + accessible (reduced-motion aware)
- **Contact form** that opens a pre-filled email
- **Resume download** built in

## 📁 Structure

```
.
├── index.html              # markup + section structure
├── assets/
│   ├── css/style.css       # all styling, theme tokens, responsive rules
│   ├── js/
│   │   ├── data.js         # content + translations (UZ/RU/EN) — edit this to update text
│   │   └── main.js         # i18n, theme, rendering & interactions
│   ├── img/                # avatar + favicon (SVG placeholders)
│   └── Firdavs_Asadov_CV.pdf
└── README.md
```

## ✏️ How to edit content

All text lives in **`assets/js/data.js`**:

- `I18N` — UI strings for each language
- `EXPERIENCE` — work history (per language)
- `PROJECTS` — project cards (per language)
- `SKILLS` — skill groups

Replace the avatar at `assets/img/avatar.svg` with your real photo
(e.g. `avatar.jpg`) and update the `src` in `index.html`.

## 🚀 Run locally

Just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8080
# visit http://localhost:8080
```

## 🌐 Deploy on GitHub Pages

1. Push to GitHub.
2. **Settings → Pages → Source:** `Deploy from a branch`.
3. Choose branch `main` (or your branch) and folder `/ (root)`.
4. Save — your site goes live at `https://<username>.github.io/<repo>/`.
