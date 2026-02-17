# SpacECE India Foundation – Preschool Landing Page

A production-ready, fully responsive landing page for SpacECE India Foundation's preschool and Parents Toddler Program.

## Project Overview

SpacECE is a joyful, child-centered preschool in Dhayari, Pune offering three programs: Toddler Program (1-2 yrs), Play Group (2-3 yrs), and Nursery (3-4 yrs). This landing page is built to be high-converting, warm, and parent-friendly with the Reggio Emilia philosophy at its core.

## Folder Structure

```
spaceece-preschool/
├── index.html              # Main landing page
├── css/
│   └── style.css           # All styles with CSS variables & media queries
├── js/
│   └── script.js           # Mobile menu, scroll reveal, parallax
├── assets/
│   ├── images/
│   │   └── spaceece_logo.jpg
│   └── icons/
└── README.md
```

## Features

- Sticky responsive header with mobile hamburger menu
- Animated hero section with floating emoji shapes and parallax
- Programs section (3 cards with featured center card)
- Five Core Learning Areas grid
- Our Promise split layout
- Reggio Emilia philosophy section
- What Your Child Gains benefit cards
- 3-step admission process
- Parent testimonials
- Gallery grid
- Contact + location section
- Final CTA section
- Footer with quick links
- Scroll-to-top button
- Scroll reveal animations
- Counter animation for stats
- Fully responsive (Mobile / Tablet / Desktop)

## Setup Instructions

1. Clone or download the project folder
2. Open `index.html` in any browser
3. No build tools or dependencies required

To use a local server (recommended):
```bash
cd spaceece-preschool
npx serve .
# OR
python3 -m http.server 8080
```

## Deployment Guide

### GitHub Pages
```bash
git init
git add .
git commit -m "feat: initial SpacECE landing page"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/spaceece-landing.git
git push -u origin main
# Then enable GitHub Pages in repo Settings > Pages
```

### Netlify (Drag & Drop)
- Go to netlify.com → New site from Git or Drag & Drop
- Drop the `spaceece-preschool/` folder
- Done – live in seconds

### Vercel
```bash
npm install -g vercel
vercel deploy
```

## Example GitHub Commit Messages

```
feat: add hero section with animated shapes
feat: programs cards with featured center layout
feat: five core learning areas grid (dark theme)
feat: scroll reveal and mobile menu toggle
fix: gallery grid responsive layout on mobile
style: match brand colors F4A300 gold + black
chore: add README and .gitignore
```

## Performance Optimization Tips

- Add real child/classroom photos to replace placeholder gradients
- Compress images using TinyPNG or Squoosh before upload
- Add `loading="lazy"` to all img tags below the fold
- Host fonts locally to avoid Google Fonts latency
- Minify CSS and JS for production using tools like csso and terser
- Add a `<link rel="preload">` for the logo and hero fonts
- Consider adding a service worker for offline caching

## Brand Colors

| Token          | Value     | Usage                  |
|----------------|-----------|------------------------|
| --color-black  | #000000   | Text, header, footer   |
| --color-gold   | #F4A300   | CTA buttons, accents   |
| --color-white  | #FFFFFF   | Backgrounds, text      |
| --color-bg     | #F9F7F2   | Section backgrounds    |

## Website

https://www.spacece.in/
