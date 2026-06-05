# Bhavya Drishti Architects

Production-ready website for Bhavya Drishti Architects built with Next.js 15 App Router, TypeScript, Tailwind CSS, Shadcn-style UI primitives, Framer Motion, MDX, React Hook Form, Zod, and enterprise SEO utilities.

## Stack

- Next.js 15 App Router with Server Components by default
- TypeScript strict mode
- Tailwind CSS v4
- Shadcn UI-compatible component structure in `src/components/ui`
- Framer Motion for subtle client-side reveal animations
- React Hook Form and Zod for lead forms
- MDX blog content in `src/content/blog`
- Dynamic metadata, Open Graph, Twitter Cards, JSON-LD, sitemap, robots, manifest, and browserconfig

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Checks

```bash
npm run lint
npm run typecheck
npm run build
```

`npm run build` also runs `next-sitemap` through `postbuild` and writes static sitemap/robots files to `public` for deployments that prefer generated files.

## Replaceable Content

- Company/contact settings: `src/data/site.ts`
- Services: `src/data/services.ts`
- Projects: `src/data/projects.ts`
- Testimonials, FAQs, team, timeline, local SEO pages: `src/data/content.ts`
- Blog posts: `src/content/blog/*.mdx`
- Placeholder images: `public/images`
- Placeholder logos: `public/logos`

The placeholder assets and copy are intentionally centralized so final photography, logos, awards, addresses, analytics IDs, and service copy can be replaced without changing page architecture.

## Environment Variables

Create `.env.local` from `.env.example`:

```bash
NEXT_PUBLIC_SITE_URL=https://www.bhavyadrishtiarchitects.example
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```

Analytics scripts render only when IDs are provided.

## Vercel Deployment

1. Import the repository into Vercel.
2. Set the environment variables above.
3. Use the default Next.js build command: `npm run build`.
4. After the final domain is connected, update `NEXT_PUBLIC_SITE_URL` for canonical URLs, structured data, sitemap, and robots.
