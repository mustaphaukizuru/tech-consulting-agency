# 🌐 UkiTech — Tech Consulting Portfolio & Agency Site

**Built by [Mustapha Ukizuru](https://mustaphaukizuru.com)**

A fully responsive, multi-page agency website for a tech consulting brand — built with HTML5, CSS3, SCSS, vanilla JavaScript, Bootstrap 5, Tailwind CSS utilities, and JSON data files.

---

## 🛠 Tech Stack

| Technology     | Role                                                  |
|----------------|-------------------------------------------------------|
| HTML5          | Semantic page structure (6 pages)                     |
| CSS3           | Animations, keyframes, custom properties              |
| SCSS           | Variables, mixins, partials, compiled to `css/main.css` |
| JavaScript     | DOM rendering, JSON fetch, scroll reveal, counters    |
| Bootstrap 5    | Grid system, navbar, accordion, responsive utilities  |
| Tailwind CSS   | Available via CDN for rapid utility overrides         |
| JSON           | All content data (services, pricing, team, blog, testimonials) |

---

## 📁 Project Structure

```
tech-consulting-agency/
├── index.html              # Homepage
├── services.html           # Services + Process
├── pricing.html            # Pricing + FAQ (monthly/annual toggle)
├── team.html               # Team + Values
├── blog.html               # Blog + Category Filter + Newsletter
├── contact.html            # Contact Form
│
├── css/
│   └── main.css            # Compiled from SCSS (ready to use)
│
├── scss/
│   ├── _variables.scss     # Colors, fonts, spacing, breakpoints
│   ├── _mixins.scss        # Reusable helpers (respond-to, glass-card, etc.)
│   ├── _base.scss          # Reset, typography, utility classes
│   ├── _navbar.scss        # Sticky nav with scroll effect
│   ├── _hero.scss          # Hero section + animations
│   ├── _components.scss    # Cards, buttons, form, footer, CTA
│   └── main.scss           # Entry point — imports all partials
│
├── js/
│   ├── main.js             # Navbar scroll, reveal observer, counters, toasts
│   └── loader.js           # JSON fetch, render helpers, form handler
│
├── data/
│   ├── services.json       # 6 service entries
│   ├── pricing.json        # 3 plans with features
│   ├── team.json           # 4 team members
│   ├── testimonials.json   # 4 client testimonials
│   └── blog.json           # 6 blog posts
│
├── package.json
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start

### Option A — Just open in browser
Since the CSS is pre-compiled, you can just open `index.html` directly in any browser.

> ⚠️ JSON files require a local server (browsers block `fetch()` from `file://`).

### Option B — Run with local server (recommended)

```bash
# Install dependencies
npm install

# Start local server + SCSS watcher simultaneously
npm start

# Or just the server
npm run serve        # → http://localhost:3000

# Or just SCSS watcher
npm run sass:watch
```

### Option C — Build for production

```bash
npm run build        # Compiles & minifies SCSS to css/main.css
```

---

## ✨ Features

- **6 full pages** — Home, Services, Pricing, Team, Blog, Contact
- **Dark-themed design** with glassmorphism cards and animated grid background
- **SCSS architecture** — partials, variables, mixins, responsive helpers
- **All content driven by JSON** — update content without touching HTML
- **Scroll reveal animations** — IntersectionObserver-based stagger effect
- **Animated counters** — number tickers on stats sections
- **Monthly/Annual pricing toggle** — live price recalculation
- **Blog category filter** — JS-powered instant filtering
- **Newsletter form** with toast notifications
- **Contact form** with validation and success feedback
- **Auto-scrolling client logos strip**
- **Mobile-first responsive** — Bootstrap grid + custom breakpoints

---

## 🖥️ Free Deployment Options

### GitHub Pages (static — free)

```bash
git init
git add .
git commit -m "🚀 launch: tech consulting agency site"
git remote add origin https://github.com/mustaphaukizuru/tech-consulting-agency.git
git push -u origin main
```

Then go to: **Repo → Settings → Pages → Branch: main → / (root) → Save**

Your site will be live at: `https://mustaphaukizuru.github.io/tech-consulting-agency/`

> ⚠️ JSON fetch works on GitHub Pages since files are served over HTTPS, not `file://`.

### Vercel (recommended — free + custom domain)

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import this repo
3. Framework: **Other** (static)
4. Build command: `npm run build`
5. Output directory: `.` (root)
6. Deploy → Live instantly at `https://your-project.vercel.app` ✅

### Netlify (also free)

1. Drag & drop the project folder at [netlify.com/drop](https://app.netlify.com/drop)
2. Done — gets a live URL instantly.

---

## 🎨 Customisation Guide

### Change brand name, colors, fonts
Edit `scss/_variables.scss`:
```scss
$color-accent:    #6378ff;   // ← your brand color
$font-heading:    'Syne', sans-serif;
$font-body:       'DM Sans', sans-serif;
```
Then run `npm run build` to recompile.

### Add/edit services
Edit `data/services.json` — add objects following the existing format. No HTML changes needed.

### Add/edit team members
Edit `data/team.json`.

### Add blog posts
Edit `data/blog.json`.

---

## 👨‍💻 Author

**Mustapha Ukizuru**
- 🌐 [mustaphaukizuru.com](https://mustaphaukizuru.com)
- 💼 [LinkedIn](https://linkedin.com/in/mustaphaukizuru)
- 🐙 [GitHub](https://github.com/mustaphaukizuru)
- 🐦 [@ukizurumustapha](https://twitter.com/ukizurumustapha)
- 📸 [@mrukizuru](https://instagram.com/mrukizuru)
