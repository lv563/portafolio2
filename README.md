# Luis Vargas — Portfolio

Professional developer portfolio built with React + Vite + TailwindCSS + Framer Motion.

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** — utility-first styling
- **Framer Motion** — smooth animations
- **react-icons** — tech stack icons

## Features

- Bilingual (EN / ES) with live toggle
- Dark mode with blue/cyan premium theme
- Glassmorphism cards + animated orbs
- Typewriter role animation in Hero
- Scroll-triggered section animations
- CV download button
- Responsive for mobile & desktop
- SEO meta tags

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Customize Content

All content lives in **one file**: `src/constants/data.js`

| What to change      | Where                                |
|---------------------|--------------------------------------|
| Links (GitHub, etc) | Top of `data.js` — GITHUB_URL etc.  |
| Hero text           | `content.en.hero` / `content.es.hero` |
| Projects            | `content.en.projects.items`          |
| Skills              | `skills` export                      |
| Experience          | `content.en.experience.items`        |
| Services            | `content.en.services.items`          |

## Assets

- **Avatar**: `public/avatar.jpeg`
- **CV PDF (English)**: `public/cv-en.pdf`
- **CV PDF (Spanish)**: `public/cv-es.pdf`

The "Download CV" button automatically serves the PDF matching the active language toggle. To update either, just replace the file in `public/` — filename must match.

## Deploy to GitHub Pages

```bash
npm run build
# then push dist/ or use GitHub Actions
```

Or deploy instantly on **Vercel / Netlify** by connecting the repo.

## Project Structure

```
portfolio/
├── public/
│   ├── avatar.jpeg       # Your photo
│   ├── cv-en.pdf         # CV (English)
│   ├── cv-es.pdf         # CV (Spanish)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── AnimatedSection.jsx
│   │   │   └── SectionHeader.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Services.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── constants/
│   │   └── data.js       ← Edit all content here
│   ├── contexts/
│   │   └── LanguageContext.jsx
│   ├── hooks/
│   │   └── useTypewriter.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
└── README.md
```
