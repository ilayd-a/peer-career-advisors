# Peer Career Advisors (Vite + React + TypeScript + Tailwind)

A production-ready starter you can run locally and deploy to Netlify/Vercel/Render. Includes:
- Vite + React 18 + TypeScript
- TailwindCSS 3
- React Router (Home, Advisors, Pricing, FAQ, Join)
- "Get matched" waitlist form (currently stores to localStorage; swap in your backend or Airtable/Forms)
- F‑1 safety copy (paid sessions are handled by U.S. team; you do not deliver paid advising)

## Quickstart

```bash
# 1) Install deps
npm install

# 2) Run dev server
npm run dev
```

Open the printed localhost URL.

## Tailwind

Tailwind is already configured via `tailwind.config.js` and `postcss.config.js`. Utilities are imported in `src/index.css`.

## Routing

Routes are defined in `src/main.tsx`. Pages live in `src/pages/`:
- `/` – Home
- `/advisors`
- `/pricing`
- `/faq`
- `/join`

## Connecting the form

Replace the console.log in `src/pages/Join.tsx` with a POST to your backend or a form SaaS.
Examples:

### A) Google Forms (no backend)
Create a form and use the form action URL; submit as `application/x-www-form-urlencoded`.

### B) Supabase (simple table)
Create a table `waitlist` with columns (name, email, school, interest). Expose a Row Level Security policy for inserts. Use the Supabase JS client in a small `/lib/supabase.ts`.

### C) Netlify Forms
Wrap the `<form>` with `data-netlify="true"` and add a hidden `name` field. Netlify will collect submissions without extra code.

## Deployment

- **Vercel**: Import the repo; framework = Vite.  
- **Netlify**: Build command `npm run build`, publish directory `dist/`.
- **GitHub Pages**: `npm run build` then serve `/dist`. (configure base in `vite.config.ts` if using a subpath)

## Compliance note

Add your own terms. Keep the copy that paid sessions are handled by your U.S. team and that nothing here is legal advice.
