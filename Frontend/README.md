# Puranik & Associates — Frontend

Responsive React (Vite + Tailwind CSS) frontend for **Puranik & Associates | Housing Society Advisory & Legal Governance**.

## Prerequisites

- Node.js 18+ and npm

## Install & Run

```bash
cd frontend
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

- `src/components/` — Modular UI sections (`Navbar`, `Hero`, `VerificationLedger`, `SocietyTypes`, `Dilemmas`, `ServicesGrid`, `SocietiesServed`, `Hubs`, `KnowledgeCenter`, `NewsDesk`, `CTABanner`, `Footer`, `AnimatedIcon`, `FloatingWhatsApp`)
- `src/data/` — Structured data arrays (`services.js`, `societies.js`, `hubs.js`, `news.js`, `dilemmas.js`)
- `src/hooks/` — `useInView`, `useReducedMotion`, `useCountUp`
- `src/pages/` — `Home.jsx` and lazy-loaded `PlaceholderPage.jsx`
- `src/styles/` — `index.css` and `animations.css`
