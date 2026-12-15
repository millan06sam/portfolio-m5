# Portfolio — Samuel Millan Benedi

M5 · Pixel Perfect — WebI (U-tad)

A one-page personal portfolio with a **blueprint theme** (technical-drawing paper, grid background, monospace font), built with **React + Vite** and **Tailwind CSS v4**. The projects shown are placeholders.

## Objective

Build a real landing page with Tailwind CSS v4: responsive from mobile to desktop, dark mode, and a coherent design system built on `@theme`.
**Bonus:** an entrance animation with `@keyframes` registered as a utility in `@theme`.

## How to run it

```bash
npm install
npm run dev      # development server
npm run build    # production build
npm run lint     # oxlint
```

## Project structure

```
index.html            The only real page. It loads the font and a small script that applies the saved theme before React renders (avoids a flash of the wrong theme).
src/
  main.jsx            Entry point: mounts <App /> into index.html
  App.jsx             Puts the sections together in order + background gradient and grid
  index.css           The design system: Tailwind import, @theme tokens, dark variant, custom utilities, animation
  components/         One file per part of the page
    Navbar.jsx        Section links, name, dark-mode toggle
    Hero.jsx          Name, title block (Made by / Degree), main buttons
    Projects.jsx      Filter buttons (All / University / Personal) + project grid
    ProjectCard.jsx   One project card (hover lift, click shows an "N/A" alert)
    Skills.jsx        Skills grouped in boxes
    Contact.jsx       Contact band
    Footer.jsx        Footer with the current year
  data/
    projects.js       Project content (kept apart from the layout)
    skills.js         Skills content
```

**Why this way:** the content (`data/`), the design system (`index.css`) and the page parts (`components/`) live apart, so changing content never touches the design, and each component only cares about its own part of the page.

## Design system (`@theme` in `src/index.css`)

All design decisions are defined once as tokens, and Tailwind turns them into classes (for example `--color-blueprint` → `bg-blueprint`, `text-blueprint`, `border-blueprint`).

| Type | Tokens |
|---|---|
| Colours | `paper`, `paper-shade`, `blueprint`, `blueprint-deep`, `blueprint-night`, `marker`, `marker-light` |
| Font | `--font-display`: IBM Plex Mono |
| Spacing | `--spacing-section` (space between sections), `--spacing-grid` (grid cell size) |
| Shadow | `--shadow-press`: hard offset shadow for the "press" effect |
| Animation | `--animate-fade-up`, `--animate-fade-up-late` + `@keyframes fade-up` (bonus) |

Other directives used:
- `@custom-variant dark` — dark mode follows a `.dark` class (toggled by the button and saved in `localStorage`) instead of only the system setting.
- `@utility bg-grid` / `bg-grid-dark` — custom utilities for the blueprint grid background.

## Requirements checklist

- **Responsive (mobile first):** base styles target mobile; `sm:`, `md:`, `lg:` add changes for bigger screens (navbar links, 1 → 2 → 3 column project grid, title size). Tested at 360, 768 and 1280 px with no horizontal scroll.
- **Dark mode:** toggle in the navbar, every section has `dark:` styles, the choice is remembered between visits. Text colours checked for WCAG AA contrast in both modes.
- **Design system on `@theme`:** see the table above; components use tokens instead of loose values.
- **Bonus animation:** `fade-up` keyframes registered in `@theme` as `animate-fade-up`; the hero and the project cards fade in. Wrapped in `motion-safe:` so users who prefer reduced motion don't get it.
- **Interaction:** hover/click "press" effect on buttons and cards, project filters with `useState`, keyboard focus rings.

## AI usage

I used **Claude (Anthropic) through Claude Code** during this project, mainly opus 5.5 (low).

- **What the AI did:** explained Tailwind v4 concepts, proposed code for the changes I asked for, found bugs, and would sometimes test the site.

## Autopsy

**Decision 1 — Project cards unavailable**
I decided to keep this feature unavailable as it would require lots more work, I kept it simple because it met the requirements and adding real projects wouldve made it more complicated.

I also made many design/aesthetic decisions throughout the making of the website, like the 'blueprint' style theme I went with. I wouldve liked to make the website more visually pleasing and improve UX, but im satisfied with what I had.

## Possible improvements

- Replace the placeholder projects and links with real ones.
- A real page per project.
- Improve visuals, animations and add more images to avoid text heavy website
