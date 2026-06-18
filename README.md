<p align="center">
  <img src="assets/banner.svg" alt="Shelf-Life — cook what you already have, waste a whole lot less" width="100%">
</p>

<h1 align="center">Shelf-Life</h1>

<p align="center"><b>A local-first pantry that tells you what's about to go bad — and what to cook before it does.</b></p>

<p align="center">
  <img alt="No build step" src="https://img.shields.io/badge/build-none-2ea44f">
  <img alt="Vanilla JS" src="https://img.shields.io/badge/vanilla-JS-f7df1e">
  <img alt="Data: 100% local" src="https://img.shields.io/badge/data-100%25%20local-6F8F58">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue">
</p>

Your fridge is not a graveyard. **Shelf-Life** keeps track of what you own, nudges you before things expire, and suggests meals you can actually make tonight — no subscription, no cloud, no account. Just you and your slightly-too-ambitious grocery hauls.

## A look inside

<p align="center">
  <img src="assets/screenshot.png" alt="Shelf-Life dashboard showing what's about to expire and what to cook" width="100%">
</p>

<p align="center"><i>Dashboard — what to use first, and tonight's top picks.</i></p>

<p align="center">
  <img src="assets/screenshot-suggestions.png" alt="Shelf-Life dinner suggestions filtered by your pantry" width="100%">
</p>

<p align="center"><i>Suggestions — meals ranked by how much of the recipe you already have.</i></p>

## What it does

- **Dashboard** — a "use me first" list sorted by how close things are to the edge.
- **Inventory** — track items, quantities, and expiry dates; freshness badges do the mental math for you.
- **Suggestions** — meals you can make *right now* from what's already in the kitchen.
- **Recipes** — browse the built-in recipe book, filtered by what you actually have.
- **Leftovers** — log leftovers so they don't quietly evolve at the back of the fridge.
- **Weekly plan** — line up the week so nothing gets wasted.

## Quick start

It's a static site. No build step, no dependencies, nothing to install.

```bash
git clone https://github.com/your-username/shelf-life.git
cd shelf-life
# then just open index.html in your browser
```

Prefer it online? Drop it on **GitHub Pages**, Netlify, or any static host — it's all front-end.

## Your data stays yours

Everything lives in your browser's `localStorage`. No servers, no accounts, no telemetry, nothing leaving your device. Want a backup or to move between browsers? Use **Export / Import** in Settings. Clear your browser data and it's gone — that's the deal, and it's on purpose.

## Built with

Plain HTML, CSS, and vanilla JavaScript. Zero frameworks, zero dependencies, zero npm install.

```
shelf-life/
├─ index.html      # the whole app shell
├─ css/            # styles
└─ js/             # data, storage, the freshness engine, and views
```

## Contributing

Issues and PRs are welcome. One house rule: keep it **dependency-free and local-first**. If a feature needs a server, it probably belongs in a different tool.

## License

[MIT](LICENSE) — do what you like, just keep the notice.

---

<p align="center"><sub>Made with care as part of <b>Reuben's</b> little toolbox.</sub></p>
