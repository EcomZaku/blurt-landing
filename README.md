# Blurt

**Blurt it out. Ship the copy.**

**Live site:** https://ecomzaku.github.io/blurt-landing/

The landing page for Blurt, a voice-dictation app for people who run stores and ads. Talk through a hook, a brief or a customer reply, and Blurt types it clean wherever your cursor is.

![The Blurt landing page](docs/screenshot.png)

## What's on the page

| Section | What it does |
| --- | --- |
| Hero | Headline, download buttons and an animated "what you said → what got typed" demo |
| Speed race | Typing at 40 words a minute against speaking at 150, side by side |
| How it works | Hold the key, say it, let go |
| Features | Auto-edit, personal dictionary, tone matching, voice snippets, quiet mode, languages |
| Try it | A live mic demo that runs on the browser's own speech recognition |
| Who it's for | Media buyers, copywriters, store owners, support, creative teams |
| Pricing | Free, Pro and Team, with a monthly/yearly toggle |
| FAQ | Five common questions |

## Run it

No build step and no dependencies. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 4173
```

Then visit http://localhost:4173.

## Files

```
index.html          the page
styles.css          all styling; colours and fonts are variables at the top
script.js           hero demo, speed race, tabs, pricing toggle, live mic demo
docs/screenshot.png the image above
```

## Make changes

- **Colours and fonts:** the `:root` block at the top of `styles.css`
- **Hero demo lines:** the `samples` list in `script.js`
- **Use cases:** the `useCases` list in `script.js`
- **Prices:** the `data-monthly` and `data-yearly` values in the pricing section of `index.html`
- **Logo:** the inline SVG with class `brand__mark` in `index.html`, plus the tab icon in `<head>`

## Before it goes live

- Prices, word limits and feature claims are placeholders.
- The download and sign-in buttons don't point anywhere yet.
- The live mic demo needs `https://` or `localhost`, and a browser with speech recognition (Chrome, Edge, Safari). Other browsers get a scripted sample.
