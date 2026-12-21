# Salman Akhtar — Personal Portfolio

Personal portfolio of Salman Akhtar, a Python backend and AI engineer.
Live at [salman-akhtar.vercel.app](https://salman-akhtar.vercel.app/).

## Credits

This site started from an open-source portfolio template. Full credit for the original design and architecture goes to its author.

- **Original template:** [Portfolio Reusable Open-Source Template](https://mehak-naqvi.vercel.app/)
- **Original author:** Mehak Naqvi ([@miss-kniz](https://github.com/miss-kniz))

If the template is useful to you, please star the original repository and support Mehak's work.

## What's on the page

- **Hero** — name, tagline and profile photo
- **About** — short bio
- **Work** — work experience
- **Projects** — project cards with Live Demo and View Code links
- **Contact** — "Want to work with me?" form (name, email, message), sent by email through Resend
- **Footer** — social links and a newsletter form that opens my Substack subscribe page
- **Navbar** — section links and a Resume button that opens the PDF in a new tab
- **Theme** — light or dark automatically, following the visitor's system setting

## Editing content

All content lives in `config/user-data/`:

- `about.ts` — name, tagline, bio, experience, social links, contact email, resume and newsletter links
- `projects.ts` — projects

The resume is `public/salmanakhtarresume.pdf` (served at `/salmanakhtarresume.pdf`). Replace the file and keep the name to update it.

SEO metadata is in `config/seo.ts`, with the sitemap in `app/sitemap.ts` and `robots.txt` in `app/robots.ts`.

## Running locally

```bash
npm install
npm run dev
```

For a production check: `npm run build` then `npm start`.

Copy `env.example` to `.env.local` and set:

- `RESEND_API_KEY` — needed for the contact form to send email
- `NEXT_PUBLIC_BASE_URL` — your live site URL (used for SEO and the sitemap)

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Resend.
