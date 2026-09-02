# UGP-MOD

Site institutionnel de l’Unité de Gestion du Programme de Modernisation de la Douane (Ministère des Finances, RDC).

## Prérequis

- Node.js 20+
- Docker (optionnel, MySQL 8)

## Démarrage

```bash
copy .env.example .env
npm install
npm run dev:web
```

Front : http://localhost:5173

API (optionnelle, seed mémoire si MySQL est arrêté) :

```bash
npm run dev:api
```

API : http://localhost:4000/api/v1/health

MySQL + seed :

```bash
docker compose up -d
npm run db:seed
```

## Stack

- `apps/web` — React 18, Vite, TypeScript, Tailwind, DaisyUI, React Router v6, Framer Motion, Formik, Yup, Zustand
- `apps/api` — Node.js, Express, MySQL 8
- `packages/shared` — types et contenu officiel (arrêté 057, plan 2026–2030)
