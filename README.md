# Mirudula S — Portfolio

A personal portfolio built with React + Vite, Framer Motion, and EmailJS.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Before you deploy

1. **Contact form** — this project uses [EmailJS](https://www.emailjs.com) so
   the form works without a backend. Create a free account, connect an email
   service, make a template, then open `src/sections/Contact.jsx` and
   replace:
   - `EMAILJS_SERVICE_ID`
   - `EMAILJS_TEMPLATE_ID`
   - `EMAILJS_PUBLIC_KEY`

   with the values from your EmailJS dashboard.

2. **Resume** — `public/resume.pdf` is your current resume. Replace this file
   whenever you update it; the filename must stay `resume.pdf` since it's
   linked directly from the Hero and Resume sections.

3. **Project screenshots** — `src/components/ProjectCard.jsx` currently shows
   a generated placeholder banner when a project has no `preview` image. Once
   you have real screenshots, add them to `src/assets/` and reference them
   from `src/data/projects.js` (e.g. `preview: projectOneScreenshot` after
   importing the image at the top of the file).

4. **Skill levels** — the percentages in `src/data/skills.js` are estimates.
   Adjust them to whatever you'd actually say in an interview.

## Folder structure

```
mirudula-portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf              # swap with your latest resume
├── src/
│   ├── assets/
│   │   └── profile.jpg
│   ├── components/             # reusable, presentational pieces
│   │   ├── Button.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SectionHeading.jsx
│   │   └── SkillCard.jsx
│   ├── data/                   # content, kept separate from markup
│   │   ├── achievements.js
│   │   ├── education.js
│   │   ├── profiles.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── hooks/
│   │   ├── useActiveSection.js # scrollspy for the navbar
│   │   └── useTypedText.js     # hero typing effect
│   ├── pages/
│   │   ├── Home.jsx            # assembles all sections
│   │   └── NotFound.jsx
│   ├── sections/               # one file per page section
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── CodingProfiles.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   └── Skills.jsx
│   ├── App.jsx                 # routing + layout shell
│   ├── index.css               # design tokens, resets, buttons
│   ├── main.jsx                 # app entry point
│   └── styles.css              # section/component-specific styles
├── index.html
├── package.json
└── vite.config.js
```

## Notes on design decisions

- **Routing**: this is a single-page portfolio (all sections live on one
  scrolling page), but `react-router-dom` is still wired up with a real
  `/` route and a `404` catch-all — useful if you later add standalone pages
  (a blog, a case-study page per project, etc.) without restructuring.
- **Code splitting**: `Home` and `NotFound` are lazy-loaded via `React.lazy`
  in `App.jsx`.
- **Accessibility**: semantic landmarks (`header`, `main`, `nav`, `footer`),
  a skip-to-content link, visible focus states, and `prefers-reduced-motion`
  support are already in place in `index.css`.
