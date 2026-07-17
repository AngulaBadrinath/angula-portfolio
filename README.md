# Angula Badrinath Portfolio

A responsive Next.js 15 portfolio built around a cyber-terminal visual system. Content is based only on the supplied resume.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Deploy

1. Create a new Git repository and push this folder.
2. Import the repository in Vercel.
3. Keep the default Next.js build settings and deploy.
4. Set `NEXT_PUBLIC_SITE_URL` if using a custom domain, then replace the placeholder production URL in `app/layout.tsx`, `app/sitemap.ts`, and `public/robots.txt`.

## Email form

The contact form provides polished client-side feedback and directs visitors to the visible email address until an email service is configured. To send messages, connect a server action to Resend or EmailJS and add the service key as a Vercel environment variable - never expose it in browser code.

## Content updates

- Profile and sections: `app/page.tsx`
- SEO: `app/layout.tsx`, `app/sitemap.ts`, `public/robots.txt`
- Visual system and responsiveness: `app/globals.css`
- Resume download: replace `public/resume.pdf`
