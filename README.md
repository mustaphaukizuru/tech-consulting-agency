# Tramora

A showcase brand and six-page website for a technology agency. I designed the logo, colors, type and pages, and built everything here.

**[Open the live site](https://mustaphaukizuru.github.io/tech-consulting-agency/)**

Tramora is a sample brand, so it has no invented clients, reviews or team. The services, prices and projects are mine: see [mustaphaukizuru.com](https://mustaphaukizuru.com).

![The Tramora symbol](assets/img/tramora-mark.svg)

## The brand

- **Name:** from trama, the thread that crosses a fabric and holds it together
- **Symbol:** a thread that turns to draw a T, with a small square as a signal light
- **Color:** 60% white and mist, 30% night blue, 10% blue and mint
- **Type:** Bricolage Grotesque for headings, Hanken Grotesk for text

## The build

- Plain HTML, CSS and JavaScript, with the fonts in the repo and no external requests
- Services, prices, projects and articles kept in `data/*.json`
- Project tabs that work with the arrow keys
- Prices in pesos or dollars, changed with one button
- A contact form that works without a server: it opens a ready email
- A layout checked at 320, 390, 820 and 1440 pixels wide
- Animation switched off for visitors who ask their device for less motion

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
| `css/main.css` | All the styles, with the brand colors at the top |
| `js/main.js` | The menu, project tabs, currency button and contact form |

## Rights

The code is under the MIT license. My name, my portrait and the Tramora logo are not. The photos of the shop and the classroom are licensed from Freepik, so please don't reuse them from here. Both fonts are under the SIL Open Font License.

Built by **Mustapha Ukizuru**. [Website](https://mustaphaukizuru.com) · [LinkedIn](https://linkedin.com/in/mustaphaukizuru)
