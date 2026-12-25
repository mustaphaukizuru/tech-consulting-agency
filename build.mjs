// Writes the six HTML pages from data/*.json. Run: npm run build
import { readFileSync, writeFileSync } from 'node:fs'

const load = (name) => JSON.parse(readFileSync(new URL(`data/${name}.json`, import.meta.url), 'utf8'))
const lines = load('services')
const plans = load('pricing')
const posts = load('blog')
const work = load('work')

const SITE = 'https://mustaphaukizuru.github.io/tech-consulting-agency/'
const BOOK = 'https://mustaphaukizuru.com/book'
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const mxn = (n) => `MX$${n.toLocaleString('en-US')}`
const usd = (n) => `US$${n.toLocaleString('en-US')}`
const price = (item) => `<span data-price data-mxn="${mxn(item.mxn)}" data-usd="${usd(item.usd)}">${mxn(item.mxn)}</span>`

const NAV = [
  ['services', 'Services'],
  ['pricing', 'Pricing'],
  ['team', 'Studio'],
  ['blog', 'Articles'],
  ['contact', 'Contact'],
]

const mark = `<svg class="mark" viewBox="0 0 64 64" aria-hidden="true"><path d="M7 14.5h22a10 10 0 0 1 10 10V56" fill="none" stroke="currentColor" stroke-width="12"/><path d="M45 8.5h12v12H45z" fill="var(--dot)"/></svg>`
const brand = `<a class="brand" href="index.html" aria-label="Tramora, home">${mark}<span>Tramora</span></a>`
const arrow = '<svg class="arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M10.5 5.500 15 10l-4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'

const currency = `<div class="currency" role="group" aria-label="Currency">
          <button type="button" data-currency="mxn" aria-pressed="true">MXN</button>
          <button type="button" data-currency="usd" aria-pressed="false">USD</button>
        </div>`

const cta = `
    <section class="cta-wrap">
      <div class="wrap">
        <div class="cta">
          <div>
            <h2>Start with the problem</h2>
            <p>A free 15-minute call with Mustapha, in English or Spanish.</p>
          </div>
          <a class="btn btn-mint" href="${BOOK}">Book a call ${arrow}</a>
        </div>
      </div>
    </section>`

const picture = (item, extra = '') =>
  `<img src="assets/img/${item.image}.webp" alt="${esc(item.name)} on screen" width="1440" height="900" ${extra}>`

const page = (file, title, description, body, { close = true } = {}) => {
  const nav = NAV.map(([f, label]) => `<li><a href="${f}.html"${f === file ? ' aria-current="page"' : ''}>${label}</a></li>`).join('\n          ')
  const url = SITE + (file === 'index' ? '' : `${file}.html`)
  writeFileSync(new URL(`${file}.html`, import.meta.url), `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#0b1224">
  <link rel="canonical" href="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE}assets/img/work-consulthub.webp">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/Bricolage.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/main.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <p class="notice">Tramora is a showcase brand, designed and built by <a href="https://mustaphaukizuru.com">Mustapha Ukizuru</a>.</p>
  <header class="site-header${file === 'index' ? ' on-dark' : ''}">
    <div class="wrap header-in">
      ${brand}
      <button class="menu" type="button" aria-expanded="false" aria-controls="nav"><span class="menu-label">Menu</span></button>
      <nav id="nav" aria-label="Main">
        <ul>
          ${nav}
        </ul>
        <a class="btn" href="${BOOK}">Book a call</a>
      </nav>
    </div>
  </header>

  <main id="main">${body}${close ? cta : ''}
  </main>

  <footer class="site-footer">
    <div class="wrap footer-in">
      <div class="footer-brand">
        ${brand}
        <p>A showcase brand by Mustapha Ukizuru, technology consultant and fractional CTO in the State of Mexico.</p>
      </div>
      <ul aria-label="Pages">
        ${NAV.map(([f, label]) => `<li><a href="${f}.html">${label}</a></li>`).join('\n        ')}
      </ul>
      <ul aria-label="Elsewhere">
        <li><a href="https://mustaphaukizuru.com">mustaphaukizuru.com</a></li>
        <li><a href="https://github.com/mustaphaukizuru">GitHub</a></li>
        <li><a href="https://linkedin.com/in/mustaphaukizuru">LinkedIn</a></li>
        <li><a href="mailto:hello@mustaphaukizuru.com">hello@mustaphaukizuru.com</a></li>
      </ul>
    </div>
    <div class="wrap footer-end">
      <p>© 2026 Mustapha Ukizuru</p>
      <p><a href="https://github.com/mustaphaukizuru/tech-consulting-agency">See the code</a></p>
    </div>
  </footer>
  <script src="js/main.js" defer></script>
</body>
</html>
`)
}

const pageHead = (title, lede, extra = '') => `
    <section class="page-head">
      <div class="wrap page-head-in">
        <div>
          <h1>${title}</h1>
          <p class="lede">${lede}</p>
        </div>${extra}
      </div>
    </section>`

// Home
const art = {
  'it-strategy-consulting': `<svg viewBox="0 0 320 130" aria-hidden="true"><path class="track" d="M20 96h70V64h80V36h130"/><path class="flow" d="M20 96h70V64h80V36h130"/><circle class="node" cx="90" cy="96" r="7"/><circle class="node" cx="170" cy="64" r="7"/><circle class="node on" cx="300" cy="36" r="9"/></svg>`,
  'ai-automation': `<div class="chat" aria-hidden="true"><p>Do you have space on Thursday?</p><p>Yes, at 10:00 or 16:00. Which one works for you?</p><p>16:00, please.</p></div>`,
  'cloud-architecture-migration': `<svg viewBox="0 0 320 130" aria-hidden="true"><path class="track" d="M80 65h76M156 65l84-40M156 65h84M156 65l84 40"/><path class="flow" d="M80 65h76l84-40"/><rect class="box" x="24" y="41" width="56" height="48" rx="9"/><circle class="node on" cx="156" cy="65" r="9"/><rect class="box" x="240" y="8" width="56" height="32" rx="8"/><rect class="box" x="240" y="49" width="56" height="32" rx="8"/><rect class="box" x="240" y="90" width="56" height="32" rx="8"/></svg>`,
  'digital-product-engineering': `<div class="pipeline" aria-hidden="true"><span>Design</span><span>Build</span><span>Test</span><span>Live</span></div>`,
}
page('index', 'Tramora | Software, cloud and AI', 'Software, cloud and AI for small businesses and schools. A showcase brand designed and built by Mustapha Ukizuru.', `
    <section class="hero">
      <div class="wrap">
        <div class="hero-text">
          <h1>Software that keeps your business moving</h1>
          <p class="lede">Web apps, cloud and AI for small businesses and schools. Built to work on an ordinary Tuesday.</p>
          <div class="actions">
            <a class="btn btn-mint" href="${BOOK}">Book a call ${arrow}</a>
            <a class="btn btn-ghost" href="services.html">See services</a>
          </div>
        </div>
        <div class="showcase" id="work">
          <div class="tabs" role="tablist" aria-label="Projects">
            ${work.map((w, i) => `<button role="tab" id="tab-${i}" aria-controls="panel-${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${esc(w.tab)}</button>`).join('\n            ')}
          </div>
          ${work.map((w, i) => `<div class="panel" role="tabpanel" id="panel-${i}" aria-labelledby="tab-${i}"${i ? ' hidden' : ''}>
            <a class="window" href="${w.url}" aria-label="${esc(w.name)}: ${w.action}"><span class="bar"><i></i><i></i><i></i></span>${picture(w, i ? 'loading="lazy"' : 'fetchpriority="high"')}</a>
            <div class="panel-text">
              <h2>${esc(w.name)}</h2>
              <p>${esc(w.text)}</p>
              <p class="stack">${esc(w.stack)}</p>
              <a class="more" href="${w.url}">${w.action} ${arrow}</a>
            </div>
          </div>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section>
      <div class="wrap">
        <div class="section-head">
          <h2>Four kinds of work, one project</h2>
          <p>Each one lists its services, times and prices.</p>
        </div>
        <div class="bento">
          ${lines.map((l) => `<a class="tile tile-${l.color}" href="services.html#${l.slug}">
            <div class="art">${art[l.slug]}</div>
            <h3>${esc(l.name)} ${arrow}</h3>
            <p>${esc(l.tagline)}</p>
          </a>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="tint">
      <div class="wrap">
        <h2>For the shop counter and the classroom</h2>
        <div class="who">
          <article>
            <img class="photo" src="assets/img/photo-shop.webp" alt="A shop owner working on a laptop at the counter" width="1600" height="1280" loading="lazy">
            <h3>Small businesses</h3>
            <p>Answer customers sooner, stop retyping data and keep your systems online.</p>
            <a class="more" href="pricing.html">See business plans ${arrow}</a>
          </article>
          <article>
            <img class="photo" src="assets/img/photo-school.webp" alt="A teacher helping students with laptops and robotics" width="1200" height="800" loading="lazy">
            <h3>Schools</h3>
            <p>Take admissions online, protect family data and train the teachers who use it.</p>
            <a class="more" href="https://mustaphaukizuru.com/schools">See the work for schools ${arrow}</a>
          </article>
        </div>
      </div>
    </section>

    <section>
      <div class="wrap split">
        <div>
          <h2>From first call to handover</h2>
          <p class="lede">You always know the next step and its price.</p>
        </div>
        <ol class="steps">
          <li><h3>Call</h3><p>15 minutes, free. You explain the problem and we agree on the limits.</p></li>
          <li><h3>Proposal</h3><p>One document with scope, price and dates, within 3 business days.</p></li>
          <li><h3>Build</h3><p>An update every week, with something you can open and try.</p></li>
          <li><h3>Handover</h3><p>Documentation, training and 30 days of support.</p></li>
        </ol>
      </div>
    </section>`)

// Services
page('services', 'Services | Tramora', 'IT strategy, AI and automation, cloud, and custom software, with prices shown before the first call.', `${pageHead('Services and prices', 'Pick the closest match. The free call settles the details.', `
        ${currency}`)}
    <section class="flush">
      <div class="wrap">
        ${lines.map((l) => `<div class="service-line line-${l.color}" id="${l.slug}">
          <div class="service-intro">
            <h2>${esc(l.name)}</h2>
            <p>${esc(l.outcome)}</p>
          </div>
          <ul class="services">
            ${l.services.map((s) => `<li>
              <a href="https://mustaphaukizuru.com/services/${l.slug}/${s.slug}">
                <div><h3>${esc(s.name)}</h3><p>${esc(s.description)}</p></div>
                <p class="when">${esc(s.duration)}</p>
                <p class="price">${price(s)}<small>${s.model}</small></p>
              </a>
            </li>`).join('\n            ')}
          </ul>
        </div>`).join('\n        ')}
        <p class="note">A starting price is the minimum, and your proposal confirms the final one. US dollar prices are estimates at 20 pesos per dollar.</p>
      </div>
    </section>`)

// Pricing
page('pricing', 'Monthly plans | Tramora', 'Three monthly plans for growing companies, with the price of each one shown in pesos and dollars.', `${pageHead('Monthly plans for growing companies', 'For teams that need steady help. Any service can also be bought on its own.', `
        ${currency}`)}
    <section class="flush">
      <div class="wrap">
        <div class="plans">
          ${plans.map((p) => `<article class="plan${p.featured ? ' plan-main' : ''}">
            <h2>${p.name}</h2>
            <p>${esc(p.summary)}</p>
            <p class="plan-price">${price(p)}<small>a month, IVA included</small></p>
            <a class="btn${p.featured ? '' : ' btn-quiet'}" href="${p.cta[1]}">${p.cta[0]}</a>
            <h3>${p.intro}</h3>
            <ul>
              ${p.features.map((f) => `<li>${esc(f)}</li>`).join('\n              ')}
            </ul>
          </article>`).join('\n          ')}
        </div>
        <p class="note">You pay in Mexican pesos. US dollar prices are estimates at 20 pesos per dollar. Schools and professionals have <a href="https://mustaphaukizuru.com/services">their own plans</a>.</p>
      </div>
    </section>

    <section class="tint">
      <div class="wrap faq">
        <h2>Before you decide</h2>
        <div>
          <details open><summary>What happens after I write to you?</summary><p>Mustapha replies within 1 business day. After a 15-minute call, you get a written proposal within 3 business days.</p></details>
          <details><summary>Do you sign an NDA?</summary><p>Yes, before we discuss the scope. Bring your template or use the standard one.</p></details>
          <details><summary>Do you work outside Mexico?</summary><p>Yes, remotely. Visits are possible in Mexico City and the State of Mexico.</p></details>
          <details><summary>Who does the work?</summary><p>Mustapha Ukizuru, on every project.</p></details>
        </div>
      </div>
    </section>`)

// Studio
page('team', 'Studio | Tramora', 'Who is behind Tramora, and how its logo, colors and type were designed.', `
    <section class="page-head">
      <div class="wrap about">
        <div>
          <h1>One builder behind the brand</h1>
          <p class="lede">I'm Mustapha Ukizuru. I created Tramora to show how I design and build a brand, a website and the software behind it.</p>
          <p>I have worked in technology since 2020, most of it inside schools in Rwanda, Ethiopia and Mexico. When you book a call here, you talk to me.</p>
          <div class="actions">
            <a class="btn" href="${BOOK}">Book a call ${arrow}</a>
            <a class="btn btn-quiet" href="https://mustaphaukizuru.com">Visit my website</a>
          </div>
        </div>
        <img class="portrait" src="assets/img/portrait.webp" alt="Mustapha Ukizuru" width="960" height="960" fetchpriority="high">
      </div>
    </section>

    <section class="dark">
      <div class="wrap logo-story">
        <svg class="blueprint" viewBox="0 0 64 64" role="img" aria-label="The Tramora symbol on its drawing grid">
          <g class="grid">${[8, 16, 24, 32, 40, 48, 56].map((n) => `<path d="M${n} 0v64M0 ${n}h64"/>`).join('')}<circle cx="29" cy="24.5" r="16"/><circle cx="29" cy="24.5" r="4"/></g>
          <path d="M7 14.500h22a10 10 0 0 1 10 10V56" fill="none" stroke="#fff" stroke-width="12"/><path d="M45 8.500h12v12H45z" fill="#2fe0b0"/>
        </svg>
        <div>
          <h2>One thread, one signal</h2>
          <p>Trama is Spanish for the thread that crosses a fabric and holds it together. Good software does that for a business: it joins the parts.</p>
          <p>In the symbol, a thread turns to draw a T. The small square completes the letter and works as a signal light. It is the only place the mark uses color.</p>
        </div>
      </div>
    </section>

    <section>
      <div class="wrap">
        <h2>Color with a budget</h2>
        <div class="budget" role="img" aria-label="60 percent white and mist, 30 percent night blue, 10 percent signal blue and mint">
          <div><b>60%</b><span>White and mist</span></div>
          <div><b>30%</b><span>Night blue</span></div>
          <div><b>10%</b><span>Blue, mint</span></div>
        </div>
        <div class="type">
          <div><p class="sample display">Bricolage Grotesque</p><p>For headings. Its uneven cuts give the name a voice of its own.</p></div>
          <div><p class="sample">Hanken Grotesk</p><p>For reading and for buttons. It stays clear at small sizes, on any screen.</p></div>
        </div>
      </div>
    </section>`)

// Articles
page('blog', 'Articles | Tramora', 'Practical articles on software costs, cloud bills and technology in schools.', `${pageHead('Articles', 'What things cost, what to check first and what I learned building them. By Mustapha Ukizuru.')}
    <section class="flush">
      <div class="wrap">
        <ul class="posts">
          ${posts.map((p) => `<li><a href="${p.url}">
            <p class="when">${p.topic}<br>${p.date}</p>
            <div><h2>${esc(p.title)}</h2><p>${esc(p.excerpt)}</p></div>
          </a></li>`).join('\n          ')}
        </ul>
        <p class="note"><a class="more" href="https://mustaphaukizuru.com/blog">Read every article on my website</a></p>
      </div>
    </section>`)

// Contact
page('contact', 'Contact | Tramora', 'Write to me or book a free 15-minute call. I reply within 1 business day.', `
    <section class="page-head">
      <div class="wrap contact">
        <div>
          <h1>What needs fixing?</h1>
          <p class="lede">Mustapha replies within 1 business day, in English or Spanish.</p>
          <dl>
            <div><dt>Call</dt><dd><a href="${BOOK}">Book 15 minutes, free</a></dd></div>
            <div><dt>Email</dt><dd><a href="mailto:hello@mustaphaukizuru.com">hello@mustaphaukizuru.com</a></dd></div>
            <div><dt>Place</dt><dd>State of Mexico, and remote</dd></div>
          </dl>
        </div>
        <form id="contactForm" class="form">
          <div class="field"><label for="name">Your name</label><input id="name" name="name" autocomplete="name" required></div>
          <div class="field"><label for="email">Your email</label><input id="email" name="email" type="email" autocomplete="email" required></div>
          <div class="field"><label for="company">Company or school (optional)</label><input id="company" name="company" autocomplete="organization"></div>
          <div class="field"><label for="service">What do you need?</label>
            <select id="service" name="service" required>
              <option value="">Choose one</option>
              ${lines.map((l) => `<option>${esc(l.name)}</option>`).join('\n              ')}
              <option>I'm not sure yet</option>
            </select>
          </div>
          <div class="field wide"><label for="message">What is happening now?</label><textarea id="message" name="message" rows="6" required></textarea></div>
          <div class="wide form-end">
            <button class="btn" type="submit">Prepare the email</button>
            <p id="formNote" role="status">This opens your mail app with the message ready. You press send.</p>
          </div>
        </form>
      </div>
    </section>`, { close: false })
