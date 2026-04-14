# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Important: Non-standard Next.js version

This project uses Next.js 16 which has breaking changes from earlier versions. **Before writing any Next.js code, read the relevant guide in `node_modules/next/dist/docs/`**. APIs, conventions, and file structure may differ from training data. Heed deprecation notices.

Key docs to reference:
- `node_modules/next/dist/docs/01-app/01-getting-started/` — fundamentals
- `node_modules/next/dist/docs/01-app/03-api-reference/` — API reference

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Production build
npm run lint     # Run ESLint
```

No test runner is configured.

## Architecture

This is a Next.js App Router project using React 19 and Tailwind CSS v4.

- `src/app/` — App Router directory. All routes, layouts, and pages live here.
- Components are **Server Components by default**. Add `'use client'` only when you need state, event handlers, lifecycle hooks, or browser APIs.
- Data mutations use **Server Functions** (`'use server'` directive). Server Actions are Server Functions passed to `<form action>` or `<button formAction>`.
- Routing is file-system based: `page.tsx` renders a route, `layout.tsx` wraps child routes.
- `params` in page components is a `Promise` and must be awaited: `const { id } = await params`.
- Styling uses Tailwind CSS v4 (configured via `postcss.config.mjs`, not `tailwind.config.js`).
