# Mweya Green Energy Website

A modern, responsive website for **Mweya Green Energy** built with **React + TypeScript + Vite** and styled with **styled-components**.

This project includes redesigned, content-rich pages (Who We Are, Our Services, Projects) and a dashboard-style News experience.

## Tech Stack

- React 18
- TypeScript
- Vite 5
- styled-components
- react-router-dom
- react-icons
- Swiper
- MUI (select usage)

## Key Features

- **Brand-consistent UI**
  - Typography and colors driven by the app theme (`src/theme/theme.ts`).
- **Who We Are (Company Profile)**
  - Detailed company profile layout with structured sections (overview, mission, focus areas, working model, social links).
- **Our Services**
  - Service pillars and engagement model.
  - Includes the services carousel (`Swipe`).
- **Projects**
  - Portfolio-style project cards, delivery model, partner CTA.
- **News (Dashboard / split view)**
  - Left: article list (title + created date)
  - Right: full article reader with images and long-form content
  - Full-screen pin/lock interaction with top/bottom navigation controls

## Getting Started

### Prerequisites

- Node.js (recommended: **18+**)
- npm (comes with Node)

### Install

```bash
npm install
```

### Run locally (development)

```bash
npm run dev
```

Vite will print the local URL (usually `http://localhost:5173`).

### Production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project Structure

```text
mweya-green-energy/
  public/
    images/
  src/
    components/
      Hero.tsx
      MyHeader.tsx
      Footer.tsx
      News.tsx
      Swipe.tsx
      Projects.tsx
      PageHero.tsx
      PageShell.tsx
      ...
    pages/
      HomePage.tsx
      AboutPage.tsx
      ServicesPage.tsx
      ProjectsPage.tsx
      NewsPage.tsx
      ContactPage.tsx
    theme/
      theme.ts
      GlobalStyle.ts
    App.tsx
    main.tsx
```

## Routing

Routes are configured in `src/App.tsx` using `react-router-dom`.

## Theming & Brand Styling

- Theme tokens live in:
  - `src/theme/theme.ts`
- Global styles reset:
  - `src/theme/GlobalStyle.ts`

Most page-level styling is done via `styled-components` inside each page/component.

## Assets

Images are served from `public/images` and referenced as `/images/...`.

## Deployment

This is a standard Vite build.

Typical deployment options:

- Netlify
- Vercel
- GitHub Pages (with a suitable base path configuration)
- Any static host

Build output is generated in `dist/`.

## Contributing

If you plan to collaborate:

- Keep UI changes consistent with theme tokens.
- Prefer small, focused commits.
- Run a build before opening a PR:

```bash
npm run build
```

## License

MIT License. See [`LICENSE`](./LICENSE).
