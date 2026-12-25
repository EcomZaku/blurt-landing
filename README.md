# Hookline landing page

An original landing page for a voice-dictation app aimed at ecommerce teams (media buyers, copywriters, store owners). Plain HTML, CSS and JavaScript, with no build step and no dependencies.

"Hookline" is a placeholder brand. The copy, prices and feature claims are placeholders too, so swap them for your own before you publish.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 4173
```

Then visit http://localhost:4173.

## What's in it

- `index.html`: the page (hero, demo, speed comparison, how it works, features, live demo, use cases, pricing, FAQ)
- `styles.css`: all styling; colours and fonts are CSS variables at the top
- `script.js`: the hero animation, speed race, tabs, pricing toggle and the live speech demo

The "Try it" section uses the browser's built-in speech recognition (Chrome, Edge, Safari). Browsers without it get a scripted sample instead. It needs `https://` or `localhost` to ask for the microphone.

## Rebrand it

- Name: search and replace `Hookline`
- Colours: edit `--accent`, `--bg` and the other variables in `styles.css`
- Logo: the inline SVG with class `brand__mark` in `index.html`, plus the favicon in `<head>`
