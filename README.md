# Puranik & Associates Society Portal

A public website for Puranik & Associates, a housing society advisory firm serving Thane, Mumbai, and Navi Mumbai. Housing society committees can explore services, read articles and updates, and request a consultation.

## What the portal offers

- An overview of society registration, legal compliance, accounting and statutory audits, AGM and SGM support, records digitization, and deemed conveyance.
- Searchable, filterable blog and news listings with individual articles.
- Careers information and office contact options by phone, email, and WhatsApp.
- A consultation request form that prepares a WhatsApp message with the visitor's preferred date and time in IST. The visitor sends the message in WhatsApp, and the advisory team confirms the appointment separately.

## Run locally

Use Node.js 24 LTS and npm. From the repository root, run:

```sh
cd Frontend
npm ci
npm run dev
```

Open the local URL printed by Vite, typically `http://localhost:5173`. The frontend runs without an `.env` file or a backend service.

## Lint, build, and preview

Run these commands from `Frontend/`:

```sh
npm run lint
npm run build
npm run preview
```

The build is generated in `Frontend/dist/`. To deploy it on a static host, configure the host to serve `index.html` for client-side routes such as `/news` and `/book-appointment` so direct links and page refreshes work.

## Repository layout

| Path | Purpose |
| --- | --- |
| [`Frontend/`](Frontend/) | React application built with Vite, React Router, and Tailwind CSS. |
| [`Frontend/src/App.jsx`](Frontend/src/App.jsx) | Site navigation routes and shared layout. |
| [`Frontend/src/Pages/`](Frontend/src/Pages/) | Home, blog, news, careers, contact, appointment, and placeholder pages. |
| [`Frontend/src/components/`](Frontend/src/components/) | Reusable UI, including the appointment form and article listings. |
| [`Frontend/src/data/`](Frontend/src/data/) | Site content and configuration, including services, articles, contact details, and consultation topics. |
| [`Frontend/src/styles/`](Frontend/src/styles/) | Global styling and animations. |
| [`Backend/`](Backend/) | Dependency setup for Express and Mongoose. The application server and API are pending. |

Dedicated pages for About, Services, Societies, Knowledge Center, Videos, and the policy pages are placeholders. The home page already provides an overview of services and the societies the firm serves.
