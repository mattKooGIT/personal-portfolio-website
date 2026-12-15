# personal-portfolio-website

My portfolio as an aspiring Product Designer / Strategist, built with Next.js and deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit the content

- **Name, intro, experience, skills, education, links:** `content/site.ts`
- **Case studies:** one MDX file per project in `content/work/`. Copy an existing one, change the frontmatter (the block between the `---` lines), and set `slug` to the file name without `.mdx`. Set `featured: true` to show it on the home page (up to 3, ordered by `order`). Add `repo:` with a GitHub URL to show a "View on GitHub" link.
- **Resume:** replace `public/resume.pdf`.
- **Fonts and colours:** the design tokens at the top of `app/globals.css`.

## Checks

```bash
npm run lint        # code style
npm run typecheck   # TypeScript
npm test            # unit tests
npm run build && npm run test:routes   # build the site, then check every page
```

## Deploy

The site deploys on Vercel from this GitHub repo: `main` goes to production, every other branch gets a preview link.

## Fonts

Apple devices show SF Pro from the system. Other devices get Inter. SF Pro is never bundled with the site, because Apple's licence does not allow it on the web.
