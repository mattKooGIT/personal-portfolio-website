# Portfolio site — v1 design (static foundation)

Date: 2026-12-13
Owner: site owner (aspiring Product Designer / Strategist)

## Intent and why

A personal portfolio that gets a recruiter or hiring manager to understand who the owner is, how they think, and what they have worked on, and makes it easy to get in touch or open the resume.

Version 1 is the **static foundation**: every page and section exists, with real structure and placeholder content the owner will replace. Motion and effects come later and sit on top of this without restructuring.

The tone is clean and minimal, close to andrewgocheco.com, with room for personal touches the way philoshimm.ca has them.

## Goals

- Pages: Home, About, Experience (resume and skills), Work (list of case studies), one case study page per project, Contact.
- Fonts, colours and spacing defined once as design tokens, so a new typeface or palette is a one-file change.
- Adding a case study means adding one file. Adding a job or skill means editing one data file.
- Deploys to Vercel from the GitHub repo, with a preview deployment for each branch.
- Responsive from phone to desktop, accessible (semantic HTML, keyboard navigation, visible focus, good contrast).

## Non-goals (for v1)

- No animation or WebGL (Lenis, GSAP, React Bits, ShaderGradient, liquid-logo, React Three Fiber). Planned for later.
- No blog, CMS, login, analytics or dark mode.
- No working contact form. Contact is email and social links.
- No real content. Placeholders only, clearly marked.

## Anti-goals

- A site that looks like a generic template: busy, card-heavy, stock gradients.
- Placeholder text that could ship by accident looking real. Placeholders read as placeholders, e.g. "[Project title]".
- A structure that has to be torn up when effects are added.

## Approaches considered

- **A. One long homepage, case studies on their own pages.** Closest to Andrew's site and best suited to scroll effects. Not chosen.
- **B. Separate pages for each section (chosen by the owner).** Room for personal extras later (e.g. photography, side projects), and each section can grow independently. The cost is more clicks to see everything, so the home page carries a short preview of each section that links to its page.
- Dropped: everything on one page (case studies would bury the rest); a CMS (more than a static site needs).

## Site structure

```
/                  Home: hero, short intro, 3 featured case studies, links into About / Experience / Contact
/about             About me: longer story, photo placeholder, what I care about, interests
/experience        Experience timeline, skills grouped by type, education, "Download resume" (PDF)
/work              All case studies, numbered list with one-line outcome, role and tags
/work/[slug]       Case study
/contact           Email, LinkedIn, GitHub, resume link
```

A header on every page: name on the left (links home), nav on the right (Work, About, Experience, Contact). On small screens the nav collapses into a simple menu button. A footer with copyright year and the same contact links.

### Home

```
[Your name]
Product Designer & Strategist
[One or two sentences on what I do and how I think.]

Selected work                                         View all →
01  [Project title]   [One-line outcome]       Strategy   →
02  ...
03  ...

[Short about teaser]  About me →
[Currently / Previously line]  Experience →
Let's talk  → email · LinkedIn · Resume
```

### Case study page

Modelled on Andrew's format, because strategy roles hire on reasoning:

1. Title and one-line summary.
2. Summary block: Role, Discipline, Context, Year, Team.
3. Four quick points: **Why it mattered / What I did / The call I made / What changed**.
4. Story sections written as headings that make an argument (problem, research, key decision, outcome).
5. **What I'd do differently.**
6. Next / previous case study links, and a link to the project's public GitHub repo when it has one.

Images are optional; each case study can have a cover image and inline images.

## Visual design (v1)

- **Colours: black and white only.** Background white (`#FFFFFF`), text black (`#0A0A0A`), muted text grey (`#6E6E73`), hairline borders light grey (`#E5E5EA`). No accent colour: links are marked by underline, and hover/focus darken the underline.
- **Type:** Apple's system font through the system font stack (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text"`), so Apple devices render SF Pro natively. Inter (via `next/font`) is the fallback for Windows, Android and Linux, then `system-ui, sans-serif`. SF Pro is not bundled or self-hosted, because Apple's licence does not allow it on the web. Large, tight headings; body at 17px with comfortable line height. A display face from Free Faces can still be swapped in later through the token.
- **Layout:** narrow reading column (about 680px) for text, wider column (about 1100px) for lists; generous vertical spacing; thin rules between list rows instead of cards.
- **Interaction:** link underlines and colour change on hover only. Nothing moves.

## Content model

- **Case studies:** one MDX file each in `content/work/`, with frontmatter: `title`, `slug`, `summary`, `role`, `discipline`, `context`, `year`, `team`, `tags`, `featured`, `order`, `cover`, `repo` (optional), and the four quick points. Body is MDX.
- **Experience, skills, education, links, name and tagline:** one typed data file, `content/site.ts`.
- **Resume:** a PDF at `public/resume.pdf` (placeholder file until the real one is added).
- Two placeholder case studies so the list and the page layout can be seen.

## How it is built (decided)

- Next.js (latest, App Router), TypeScript, Tailwind CSS. Statically generated pages.
- MDX for case studies.
- GitHub repo `mattKooGIT/personal-portfolio-website`; Vercel connected to it, deploying `main` to production and other branches to previews.
- The existing `index.html` (Next.js tutorial starter) is removed; the README is updated.
- Future effects slot in as client components and a provider in the root layout; nothing in v1 should block that.

## My calls (the owner can change these)

- Inter as the non-Apple fallback, the exact greys, and the column widths above.
- Nav order: Work, About, Experience, Contact. "Resume" lives on Experience and Contact rather than in the nav.
- Home shows 3 featured case studies, chosen with `featured: true`.
- The MDX loader (`next-mdx-remote` or `@next/mdx`), and how frontmatter is validated, are left to the builder.
- Page metadata: title and description per page, plus a basic Open Graph image.

## Left to the builder

File layout inside `app/`, component breakdown, exact spacing scale, the mobile menu's implementation, and the testing approach (at minimum: typecheck, lint and a production build pass; each route renders).

## Open items for later (not blocking v1)

- Real case studies, bio, experience and resume.
- A display typeface choice from Free Faces.
- Personal touches (e.g. photography, side projects, GitHub activity).
- The effects pass: Lenis, GSAP reveals, one hero moment (ShaderGradient or liquid-logo).
- Custom domain.
