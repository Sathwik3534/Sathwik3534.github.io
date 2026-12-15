# Sathwik's portfolio

Personal portfolio site in a "soft neubrutalism" style, built with Vite, React, TypeScript and Tailwind CSS.
It deploys to GitHub Pages at **https://sathwik3534.github.io**.

## Run it locally

You need Node.js 20.19 or newer (24 recommended).

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # type-check and build into dist/
npm run preview    # serve the built dist/ locally
npm run lint       # oxlint
```

## Edit the content

**All text lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).** You never need to open a component.

- Profile, hero headline, badge, links: `profile`
- Section titles and intros: `sectionCopy`
- Skills, projects, journey (timeline), certifications, stats: their own arrays
- **Leave any URL as `''` to hide that button.** This covers project `repo` / `live`, `profile.resume` and certification `url`, so there are no broken links.
- **Empty an array (e.g. `journey = []`) to hide that section** and its jump-link chip.

### Add your resume

1. Put the PDF in `public/`, e.g. `public/resume.pdf`.
2. In `src/data/portfolio.ts`, set `resume: '/resume.pdf'`.

### SEO and social previews

The page title, meta description and Open Graph tags are in [`index.html`](index.html), because they have to be in the HTML before React runs.
The social preview image is `public/og-image.png` (1200 × 630).

## Contact form (Web3Forms)

The contact form sends messages to your Gmail through [Web3Forms](https://web3forms.com), a free form-to-email service, so there's no backend.

1. Go to https://web3forms.com, enter the Gmail address that should receive messages, and click **Create Access Key**. The key arrives in that inbox.
2. **Locally:** copy `.env.example` to `.env` and paste the key after `VITE_WEB3FORMS_KEY=`. `.env` is git-ignored, so it never gets committed.
3. **On GitHub (for the live site):** go to the repo's **Settings → Secrets and variables → Actions → New repository secret**.
   - Name: `VITE_WEB3FORMS_KEY`
   - Secret: your access key

   Or with the GitHub CLI: `gh secret set VITE_WEB3FORMS_KEY` (it prompts for the value).
4. Re-run the deploy: push any commit, or go to **Actions → Deploy to GitHub Pages → Run workflow**.

Note: a Web3Forms access key isn't a password. It only lets someone send messages *to* your inbox, and it ends up in the site's JavaScript by design. Keeping it in a secret just keeps it out of the source code.

Without a key the site still works: the form tells visitors to use the **Email me** button instead.

## Deploy to GitHub Pages

Deploys run automatically from [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`.

One-time setup: go to the repo's **Settings → Pages → Build and deployment → Source**, and choose **GitHub Actions**.

### Using a different repo name

This repo is a user site (`<username>.github.io`), so it's served from the domain root and `base` in [`vite.config.ts`](vite.config.ts) is `'/'`.
If you deploy from any other repo, say `portfolio`, set `base: '/portfolio/'` and update the absolute URLs in `index.html` and `public/404.html`.

## Project structure

```
src/
  data/portfolio.ts        ← all content
  components/
    sections/              ← Hero, Stats, Skills, Projects, Journey, Certifications, Contact, Footer
    ContactForm.tsx        ← Web3Forms form: validation, honeypot, loading / success / error states
    ui.tsx                 ← buttons and section wrapper
    icons.tsx
  index.css                ← design tokens (colours, fonts, shadows) and neubrutalist styles
public/                    ← favicon, social image, 404.html (copied as-is into the build)
```
