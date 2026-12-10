# InteractUp — Website Redesign (Nexus National Hackathon 2026)

A complete redesign concept for [InteractUp](https://www.interactup.in/), built for **Round 1 (Website Reimagination Challenge)** of the **InteractUp Nexus National Hackathon 2026**.

> **Concept:** *"Start small. Go national."*  
> One community, four doors — a bold, human-first digital home for students, colleges, companies, and builders.

---

## 🌐 Live Website

- **Live URL:** [InteractUp on GitHub Pages](https://ranjithrosan17.github.io/interactup-nexus-redesign/)
- **Source code:** [GitHub repository](https://github.com/RANJITHROSAN17/interactup-nexus-redesign)
- **Deployment:** GitHub Actions workflow in `.github/workflows/deploy-pages.yml`.

---

## What this redesign solves

The original InteractUp website had strong content and real impact, but the experience was cluttered, repetitive, and didn't clearly guide different audiences. This redesign:

- **Gives every audience a clear path** — Students, Colleges, Companies/Brands, and Founders/Community each get a dedicated entry point.
- **Turns information into a story** — from "what is InteractUp?" to "how do I start?" in one smooth flow.
- **Makes the brand feel alive** — bold editorial typography, warm colors, motion, and real community photos.
- **Puts action first** — join, partner, register, and explore are always one click away.
- **Works beautifully on every screen** — fully responsive, accessible, and fast.

---

## Key Features

- **Audience pathway selector** — interactive "four doors" section that personalizes the message for Students, Colleges, Companies, and Community/Founders.
- **Live competitions spotlight** — featured competition cards with real Unstop registration links (Nexus Hackathon, Co-Founder Challenge, The Great Debate, Valuation Vanguard 2026).
- **Filterable initiative explorer** — browse all 13 InteractUp initiatives by category (Soft Skills & Stage, Hard Skills & Careers, Execution & Startups, Wellness & Global).
- **Animated impact counters** — 6,000+ members, 45+ campuses, 13+ initiatives, 120+ showcases.
- **Live projects showcase** — pan-India execution story with city coverage and collaboration CTA.
- **College partnership section** — clear benefits grid + dedicated brand/company collaboration banner.
- **Community gallery** — filterable real-moment gallery with category tabs.
- **FAQ accordion** — answers the most common questions for new visitors.
- **Responsive navigation** — sticky nav with mobile menu and smooth-scroll anchors.
- **Premium motion** — subtle scroll reveals and micro-interactions (Framer Motion).
- **Deploy-ready** — works on Vercel, Netlify, or any static host.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS v4 + custom CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Instrument Serif + DM Sans (Google Fonts) |
| Deployment | GitHub Pages via GitHub Actions (static SPA) |

---

## Project Structure

```text
interactup-nexus-redesign/
├── .github/workflows/
│   └── deploy-pages.yml     # Build and deploy to GitHub Pages
├── public/
│   ├── images/              # Logo + gallery images
│   └── _redirects           # Netlify SPA routing (optional host)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Reveal.jsx       # Scroll reveal animation wrapper
│   │   └── CountUp.jsx      # Animated number counter
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── AudiencePaths.jsx
│   │   ├── Competitions.jsx
│   │   ├── Initiatives.jsx
│   │   ├── Impact.jsx
│   │   ├── LiveProjects.jsx
│   │   ├── CollegePartners.jsx
│   │   ├── Gallery.jsx
│   │   ├── FAQ.jsx
│   │   └── JoinCTA.jsx
│   ├── data/
│   │   └── content.js       # All site content in one place
│   ├── utils/
│   │   └── assets.js        # GitHub Pages-safe public image URLs
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css            # Design tokens + global styles
├── docs/                    # Submission documentation
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

---

## Run locally

```bash
# 1. Install the locked dependencies
npm ci

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

The dev server runs on `http://localhost:4173`.

---

## Deploy

### GitHub Pages (configured)

This repository deploys with the workflow in `.github/workflows/deploy-pages.yml`. The workflow requests GitHub Actions as the Pages source using its `pages: write` permission; if a repository policy blocks that update, set it manually under **Settings → Pages → Build and deployment → Source**.

1. Push changes to `main` (or run the workflow manually from **Actions**); the workflow installs the locked dependencies, builds the Vite site, and publishes `dist/`.
2. The Vite base path is derived from the repository name in GitHub Actions, and public images use the same base so the project site works at `/interactup-nexus-redesign/`.

Live site: <https://ranjithrosan17.github.io/interactup-nexus-redesign/>

### Other static hosts

The project can also be hosted on Vercel or Netlify with build command `npm run build` and output directory `dist`. The included `public/_redirects` is for Netlify SPA routing.

---

## Content & credits

- Brand/content source: [interactup.in](https://www.interactup.in/) (official InteractUp website)
- Community photos: InteractUp gallery assets (used for the redesign concept)
- Icons: [Lucide](https://lucide.dev/)
- Fonts: [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) & [DM Sans](https://fonts.google.com/specimen/DM+Sans)

This is a hackathon redesign concept created for the InteractUp Nexus National Hackathon 2026. InteractUp's name, logo, and content belong to InteractUp.
