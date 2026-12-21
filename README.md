# Salman Akhtar — Portfolio

Personal portfolio of Salman Akhtar, a Python backend and AI engineer.

**Live:** [salman-akhtar.vercel.app](https://salman-akhtar.vercel.app/)

## Sections

- **Hero** — name, tagline and photo
- **About** — short bio
- **Work** — work experience
- **Projects** — project cards with Live Demo and View Code links
- **Contact** — "Want to work with me?" form, sent by email with Resend
- **Footer** — social links and a newsletter form that opens my Substack subscribe page

The navbar has section links and a Resume button that opens the PDF in a new tab. The theme follows the visitor's system setting (light or dark).

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Resend.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production check, run `npm run build` and then `npm start`.

## Environment variables

Copy `env.example` to `.env.local` and set:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Sends the contact form emails |
| `NEXT_PUBLIC_BASE_URL` | Live site URL, used for SEO and the sitemap |

## Editing content

- `config/user-data/about.ts` — name, tagline, bio, experience, social links, contact email, resume and newsletter links
- `config/user-data/projects.ts` — projects
- `config/seo.ts` — page title, description and social-share metadata
- `public/salmanakhtarresume.pdf` — resume (replace the file, keep the name)
