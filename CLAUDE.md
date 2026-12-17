# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal e-portfolio for Arvel Francisco (Full Stack Engineer), built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and shadcn/ui (New York style, neutral base color). Content is static JSON in `src/data/`. Live at https://arvel-portfolio.netlify.app/, deployed via Netlify.

## Commands

```bash
npm run dev      # start dev server (Next.js, Turbopack default)
npm run build    # production build
npm run start    # run production build
npm run lint     # eslint (flat config: eslint-config-next core-web-vitals + typescript)
```

Env vars (runtime only, for the contact form): `EMAIL_JS_SERVICE_ID`, `EMAIL_JS_TEMPLATE_NAME`, `EMAIL_JS_PUBLIC_KEY`, `EMAIL_JS_PRIVATE_KEY`.

There is no test suite configured in this repo.

## Architecture

**Single page.** `/` (`src/app/page.tsx`) stacks section components from `src/app/_components/` in order: Hero → About → Project → Skill → Contact. Each section receives its data as props. The page is fully static (prerendered at build time).

**Content lives in JSON files under `src/data/`**, no database:
- `profile.json` — bio/contact info (used by the layout's Navbar/Footer and several sections)
- `projects.json` — array order is display order; `image` is a `/public` path (uploaded screenshots live in `public/projects/`), or `null` to fall back to `placeholderIcon` / `initials`
- `skills.json` — array order is display order; `icon: null` renders a text badge
- `index.ts` — imports the JSON and casts it to the `Profile` / `Project` / `Skill` types in `src/types/type.ts` (JSON imports are typed as plain strings, so a typo in a tag or icon name won't be caught by tsc — keep values in sync with `skillNames` and `placeholderIcons`).

To change content, edit the JSON and redeploy. `projects.placeholderIcon` stores a key into `placeholderIcons` (`src/lib/placeholder-icons.ts`), not a component — add the Lucide icon there before using a new name. `projects.tags` / `skills.name` must be in the `skillNames` array in `src/types/type.ts`.

The site previously used Supabase Postgres + Storage via Drizzle and had an admin area at `/my-profile`; both were removed so the site doesn't depend on a Supabase project that pauses when idle. See git history before that change if they're ever needed again.

**Contact form flow:** `src/app/_components/contact.tsx` collects form data, validates client-side with the Zod schema in `src/app/schema/contact.ts` (`contactSchema`), then POSTs JSON to the route handler at `src/app/api/send-email/route.ts`. That route re-validates required fields and forwards the message to the EmailJS REST API (`api.emailjs.com`) using service/template/public/private keys from environment variables (`EMAIL_JS_SERVICE_ID`, `EMAIL_JS_TEMPLATE_NAME`, `EMAIL_JS_PUBLIC_KEY`, `EMAIL_JS_PRIVATE_KEY`). There is no email-sending logic on the client — EmailJS is only ever called server-side from this route.

**Styling/theming:** Tailwind v4 with CSS custom properties defined in `src/app/globals.css` (`:root` / `.dark` blocks, OKLCH colors), toggled via `next-themes` (`ThemeProvider` in `src/components/ui/theme-provider.tsx`, wired in `src/app/layout.tsx` with `attribute="class"`). Path alias `@/*` maps to `src/*` (see `tsconfig.json` and `components.json` aliases). Use the `cn()` helper from `src/lib/utils.ts` (clsx + tailwind-merge) when combining conditional class names.

**UI primitives** in `src/components/ui/` are shadcn/ui components (button, card, badge, input, textarea, pagination, sheet, sonner toaster, spinner, separator) — treat these as generated/vendored; prefer composing them over editing internals unless fixing a real bug. Shared layout pieces (navbar, footer) live in `src/components/layout/`, scroll/reveal animation helpers in `src/components/motion/`.

React Compiler is enabled (`reactCompiler: true` in `next.config.ts`), so manual `useMemo`/`useCallback` micro-optimizations are generally unnecessary for new code.
