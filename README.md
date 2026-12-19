# Hoitotyö Korteissa

Bilingual (**Finnish / Ukrainian**) interactive visual study-card web application for nursing learners, featuring structured disease cards, core clinical protocols, pharmacology cards, and dosage calculation exercises.

## Features

- **118 Visual Study Cards** across 14 categories with custom flat-vector SVG medical illustrations
- **Bilingual Card Switcher:** `FI` (Finnish), `FI+UK` (bilingual), and `UK` (Ukrainian)
- **Catalog View:** instant bilingual search, category & mastery status filters, lightbox modal, keyboard shortcuts, and card printing
- **Flashcards View:** smooth 3D Flip mode and interactive Blur-to-Reveal section recall mode with `localStorage` mastery tracking
- **Quiz View:** mixed exam, identify by symptoms, find `HÄLYTYS` red flags, choose nursing actions, and interactive clinical dosage calculations (`Lääkelaskut`) with formula hints and step-by-step solutions

## Tech Stack

- React 19 + TypeScript + Vite
- Custom CSS with responsive grid and print styles
- `lucide-react` UI icons + handcrafted SVG medical illustrations

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Server

```bash
npm run build
npm start
```

### Optional Password Protection

Copy `.env.example` to `.env` and set `APP_PASSWORD` and `SESSION_SECRET` to protect the app behind a session-cookie login screen when served via `npm start`. Leave `APP_PASSWORD` empty to disable authentication.

## Disclaimer

This application is an independent educational study aid for personal self-study. It is not a substitute for professional medical judgment, clinical guidelines, or institutional protocols.
