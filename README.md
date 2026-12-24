# Consulting website

A six-page website for my consulting practice. It is plain HTML, CSS and a little JavaScript, built from JSON files.

**[Open the live site](https://mustaphaukizuru.github.io/tech-consulting-agency/)**. My main website, with the store and client portal, is [mustaphaukizuru.com](https://mustaphaukizuru.com).

## What it shows

- Six pages that share one header, footer and design
- Services, prices, projects and articles kept in `data/*.json`
- Prices in pesos or dollars, changed with one button
- A contact form that works without a server: it opens a ready email
- A layout checked at 320, 390, 820 and 1440 pixels wide
- No framework and no external requests: the fonts are in the repo

## Change it

Edit the files in `data/`, then build the pages again. You need Node 20 or newer.

```bash
npm run build
npm run serve
```

| File | What it holds |
|---|---|
| `build.mjs` | The page templates |
| `data/` | Services, plans, projects and articles |
| `css/main.css` | All the styles, with my brand colors at the top |
| `js/main.js` | The menu, the currency button and the contact form |

## Rights

The code is under the MIT license. My name, logo and portrait are not. The photos of the shop, the designer and the classroom are licensed from Freepik, so please don't reuse them from here. Geist is under the SIL Open Font License.

Built by **Mustapha Ukizuru**. [Website](https://mustaphaukizuru.com) · [LinkedIn](https://linkedin.com/in/mustaphaukizuru)
