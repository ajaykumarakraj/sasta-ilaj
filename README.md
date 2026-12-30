# CarePoint website

A React + TypeScript + Vite + Tailwind CSS starter website with separate routes.

## Pages

- `/` — Home
- `/about` — About
- `/contact` — Contact
- `/login` — Login
- `/signup` — Signup
- `/hospital/:id` — Hospital details

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Important

Authentication and contact form are frontend demos. They do not create real accounts,
verify passwords, send emails, or store enquiries. Connect a secure backend or Firebase
Authentication before production use. Hospital records are sample data and should be
replaced with verified information.

For deployment, configure your hosting provider to serve `index.html` for unknown
routes (SPA fallback), otherwise direct refresh on `/about` or `/login` may return 404.
