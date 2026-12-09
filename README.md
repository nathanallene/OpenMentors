# ForAIMentors — Next.js landing page

Converted from the supplied ForAIMentors team-photo HTML prototype. The original forest-green, ivory and terracotta design, text, sections, and interactions are preserved. The responsive hero now uses the original locally stored WebP at all screen sizes.

## Run locally

Requires Node.js 20.9+ (Node 22 recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run build` for the production build and `npm start` to serve it. `npm run typecheck` runs TypeScript checks after dependency installation.

## Optional integrations

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_CALENDLY_URL` to your actual booking link. `NEXT_PUBLIC_CONTACT_EMAIL` enables a mailto draft in the user's email client; it does not send email from a server. Without these variables, the booking and contact controls explicitly display prototype notices. For actual email delivery, integrate a server-side email provider. No secret credentials should be placed in public environment variables.

## Source layout

- `app/`: App Router page, metadata and original CSS.
- `components/`: React sections with state-driven service selection, insights filtering, article overview dialogs, FAQ and contact.
- `lib/content.ts`: service, article and FAQ content from the HTML prototype. Full articles were not provided; the RAG category has no articles yet.
- `public/images/team.webp`: exact supplied photo, credited to Cherrydeck / Unsplash. Verify the photo usage rights for your deployment.

No external image fetches or font downloads are required. No fabricated booking URL or contact address is included.
