# Portfolio v1 (static foundation) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A static, placeholder-filled Next.js portfolio with Home, About, Experience, Work, case study and Contact pages, ready to deploy on Vercel.

**Architecture:** Next.js App Router, every route statically generated. Site-wide content (name, tagline, experience, skills, links) lives in one typed file; case studies are MDX files with validated frontmatter, read at build time by a small loader. Design tokens (font stack, colours, widths) are defined once in the global stylesheet as Tailwind theme variables.

**Tech Stack:** Next.js (latest) + React + TypeScript, Tailwind CSS v4, `next-mdx-remote` (RSC) + `gray-matter` + `zod` for case studies, Vitest for tests, `next/font/google` for Inter.

**Spec:** `docs/superpowers/specs/2026-12-13-portfolio-site-design.md`

## Global Constraints

- Colours, black and white only: background `#FFFFFF`, text `#0A0A0A`, muted `#6E6E73`, border `#E5E5EA`. No accent colour; links use underline, hover/focus darken the underline.
- Font stack, in order: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text"`, then Inter (via `next/font`), then `system-ui, sans-serif`. Never bundle or self-host SF Pro.
- Body text 17px, comfortable line height; large, tight headings.
- Reading column about 680px; list column about 1100px. Thin rules between list rows, no cards.
- Nothing animates in v1. No Lenis, GSAP, React Bits, ShaderGradient, liquid-logo, R3F.
- No blog, CMS, login, analytics, dark mode, or contact form.
- Placeholders must read as placeholders, in square brackets: `[Your name]`, `[Project title]`, `[One-line outcome]`.
- Nav order: Work, About, Experience, Contact. Resume link appears on Experience and Contact, not in the nav.
- Home shows the case studies with `featured: true`, at most 3, in `order`.
- Accessibility: semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, keyboard-reachable nav and menu, visible focus outline.
- `design-taste-frontend` may be used as a quality check on type, spacing and detail, but this spec decides layout: no full-bleed photo sections, no stand-in photographs, no hero effects.

## Review Focus

1. Visiting `/work/does-not-exist` should show the 404 page, not crash (Task 5 test).
2. A case study with no `repo` should show no GitHub link; one with a `repo` shows it (Task 5 test).
3. A case study with a missing or wrong frontmatter field should fail the build with a message naming the file and field (Task 2 test).
4. First and last case studies should show only the neighbour that exists (Task 2 test on `getAdjacent`).
5. On a phone-width screen, the nav menu opens with keyboard and closes with Escape and when a link is chosen (Task 3 test).

---

## File Structure

```
app/
  layout.tsx              root layout: fonts, header, footer, metadata defaults
  globals.css             Tailwind import + design tokens + base typography
  page.tsx                Home
  about/page.tsx
  experience/page.tsx
  contact/page.tsx
  work/page.tsx           all case studies
  work/[slug]/page.tsx    case study
  not-found.tsx
components/
  site-header.tsx         name + nav; renders MobileMenu under md
  mobile-menu.tsx         client component: button, open/close, Escape
  site-footer.tsx
  container.tsx           <Container width="reading" | "wide">
  work-list.tsx           numbered list rows for case studies
  mdx.tsx                 MDX component map (headings, links, images)
content/
  site.ts                 typed site data
  work/placeholder-strategy.mdx
  work/placeholder-design.mdx
lib/
  work.ts                 case study loader + schema
public/resume.pdf         placeholder PDF
tests/
  site.test.ts
  work.test.ts
  fixtures/work/          fixture MDX for loader tests
  mobile-menu.test.tsx
  routes.test.ts          reads built HTML after `next build`
```

---

### Task 1: Scaffold, tokens and tooling

**Files:**
- Create: Next.js app files (`package.json`, `tsconfig.json`, `next.config.ts`, `eslint` config, `postcss.config.mjs`), `app/globals.css`, `app/layout.tsx` (minimal), `app/page.tsx` (minimal), `vitest.config.ts`, `.gitignore`
- Delete: `index.html`
- Modify: `README.md`

**Interfaces:**
- Produces: Tailwind theme tokens usable as classes: `bg-bg`, `text-fg`, `text-muted`, `border-line`, `font-sans`, `max-w-reading` (680px), `max-w-wide` (1100px). npm scripts: `dev`, `build`, `start`, `lint`, `typecheck` (`tsc --noEmit`), `test` (`vitest run --exclude tests/routes.test.ts`), `test:routes` (`vitest run tests/routes.test.ts`).

- [ ] **Step 1:** Delete `index.html`. Run `npx create-next-app@latest . --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm`. If it refuses because `README.md` exists, move README aside, scaffold, then restore it.
- [ ] **Step 2:** In `app/globals.css`, define the Global Constraints colours, widths and font stack as `@theme` variables (font stack referencing the Inter CSS variable from `next/font` in the second slot). Set body to `bg-bg text-fg`, 17px, line-height 1.6; visible `:focus-visible` outline in `#0A0A0A`; links underlined with `text-underline-offset` and a muted underline that turns `#0A0A0A` on hover/focus.
- [ ] **Step 3:** In `app/layout.tsx`, load Inter with `next/font/google` (`variable: "--font-inter"`), set `<html lang="en">`, default metadata `title: { default: "[Your name] — Product Designer & Strategist", template: "%s — [Your name]" }`. Replace `app/page.tsx` with a single `h1` `[Your name]`. Remove scaffold assets in `public/` that are unused.
- [ ] **Step 4:** Install `vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom` as dev deps; `vitest.config.ts` with the `@` alias and `environment: "jsdom"`. Add the npm scripts above.
- [ ] **Step 5:** Update `README.md`: what the site is, `npm run dev`, how to add a case study (one MDX file in `content/work/`), how to edit experience (`content/site.ts`), where the resume goes, and Vercel deploys `main`.
- [ ] **Step 6:** Verify: `npm run lint && npm run typecheck && npm run build` all succeed.
- [ ] **Step 7:** Commit: `git add -A && git commit -m "Scaffold Next.js app with design tokens"`.

---

### Task 2: Content: site data and case study loader

**Files:**
- Create: `content/site.ts`, `lib/work.ts`, `content/work/placeholder-strategy.mdx`, `content/work/placeholder-design.mdx`, `tests/site.test.ts`, `tests/work.test.ts`, `tests/fixtures/work/{a,b,c,bad}.mdx`

**Interfaces:**
- Produces from `content/site.ts`:
  ```ts
  export type Job = { role: string; company: string; start: string; end: string | "Present"; summary: string };
  export type SkillGroup = { label: string; items: string[] };
  export type Education = { school: string; credential: string; years: string };
  export type Link = { label: string; href: string };
  export const site: {
    name: string; title: string; intro: string; aboutTeaser: string; currently: string;
    email: string; links: Link[]; resumeHref: "/resume.pdf";
    jobs: Job[]; skills: SkillGroup[]; education: Education[];
  };
  ```
- Produces from `lib/work.ts`:
  ```ts
  export type CaseStudy = {
    slug: string; title: string; summary: string; role: string; discipline: string;
    context: string; year: string; team: string; tags: string[]; featured: boolean; order: number;
    cover?: string; repo?: string;
    quick: { whyItMattered: string; whatIDid: string; theCall: string; whatChanged: string };
    body: string; // raw MDX without frontmatter
  };
  export function getAllCaseStudies(dir?: string): CaseStudy[];          // sorted by order asc
  export function getCaseStudy(slug: string, dir?: string): CaseStudy | null;
  export function getFeatured(dir?: string): CaseStudy[];                // featured, by order, max 3
  export function getAdjacent(slug: string, dir?: string): { prev: CaseStudy | null; next: CaseStudy | null };
  ```
  `dir` defaults to `content/work` resolved from `process.cwd()`. Slug comes from the frontmatter `slug`; it must equal the filename (without `.mdx`).

- [ ] **Step 1: Write failing tests.**
  `tests/site.test.ts`: `site.name`, `site.title`, `site.email` are non-empty; every `links[].href` starts with `http`, `https` or `mailto:`; `site.resumeHref === "/resume.pdf"`; at least one job, skill group and education entry.
  `tests/work.test.ts` against `tests/fixtures/work` (fixtures `a` order 1 featured, `b` order 2 featured with `repo`, `c` order 3 not featured; `bad.mdx` lives in `tests/fixtures/work-bad/` and lacks `role`):
  - `getAllCaseStudies(FIX).map(s => s.slug)` equals `["a","b","c"]`
  - `getFeatured(FIX).map(s => s.slug)` equals `["a","b"]`
  - `getCaseStudy("b", FIX)?.repo` is a string; `getCaseStudy("a", FIX)?.repo` is `undefined`; `getCaseStudy("nope", FIX)` is `null`
  - `getAdjacent("a", FIX)` → `prev` null, `next.slug` `"b"`; `getAdjacent("c", FIX)` → `prev.slug` `"b"`, `next` null
  - `getAllCaseStudies(BAD)` throws an error whose message contains `bad.mdx` and `role`
  - a fixture whose `slug` differs from its filename throws, message contains the filename
  - `body` does not contain the frontmatter `---` block
- [ ] **Step 2:** Run `npm test`. Expected: FAIL (modules not found).
- [ ] **Step 3:** Implement `content/site.ts` with bracketed placeholders (`name: "[Your name]"`, `title: "Product Designer & Strategist"`, two jobs, three skill groups (Research, Design, Strategy), one education entry, links for LinkedIn and GitHub (`https://github.com/mattKooGIT`), `email: "[you@example.com]"` written as a `mailto:` link where used).
- [ ] **Step 4:** Implement `lib/work.ts`: read `*.mdx` with `fs`, parse with `gray-matter`, validate with a `zod` schema matching `CaseStudy` (`repo` optional URL, `cover` optional string), wrap validation errors as `Error(\`${file}: ${field} ${message}\`)`.
- [ ] **Step 5:** Write the two placeholder case studies in `content/work/` (orders 1 and 2, both featured; one with `repo`, one without). Body uses the spec's story sections as `##` headings: `[Problem]`, `[Research]`, `[The key decision]`, `[Outcome]`, `What I'd do differently`, each with one bracketed placeholder paragraph.
- [ ] **Step 6:** Run `npm test`. Expected: PASS.
- [ ] **Step 7:** Commit: `git commit -m "Add site data and case study loader"` (add the files above by path).

---

### Task 3: Layout shell: header, mobile menu, footer, container

**Files:**
- Create: `components/container.tsx`, `components/site-header.tsx`, `components/mobile-menu.tsx`, `components/site-footer.tsx`, `tests/mobile-menu.test.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: `site` from `content/site.ts`.
- Produces:
  ```ts
  export const navItems: { label: string; href: string }[]; // in site-header.tsx: Work /work, About /about, Experience /experience, Contact /contact
  export function Container(props: { width?: "reading" | "wide"; className?: string; children: React.ReactNode }): JSX.Element; // default "wide"
  export function MobileMenu(props: { items: { label: string; href: string }[] }): JSX.Element; // "use client"
  ```

- [ ] **Step 1: Write failing tests** in `tests/mobile-menu.test.tsx` (mock `next/link` as a plain `<a>`):
  - the button has `aria-expanded="false"` and accessible name `Menu`; the links are not in the document
  - pressing Enter on the focused button opens it: `aria-expanded="true"`, four links present in nav order
  - pressing Escape closes it and returns focus to the button
  - clicking a link closes it
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement the four components. Header: name (links `/`) left, inline nav at `md` and up, `MobileMenu` below `md`; mark the current page's link with `aria-current="page"` (header is a client component only if needed for `usePathname`; prefer a small client `NavLink`). Footer: `© {year} {site.name}`, email, links. `layout.tsx` renders header, `<main id="main">`, footer, plus a "Skip to content" link as the first focusable element.
- [ ] **Step 4:** Run `npm test`. Expected: PASS. Then `npm run build`. Expected: success.
- [ ] **Step 5:** Commit: `git commit -m "Add header, mobile menu, footer and container"`.

---

### Task 4: Home, About, Experience, Contact pages

**Files:**
- Create: `components/work-list.tsx`, `app/about/page.tsx`, `app/experience/page.tsx`, `app/contact/page.tsx`, `app/not-found.tsx`, `public/resume.pdf`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `site`, `getFeatured()`, `Container`.
- Produces: `export function WorkList(props: { items: CaseStudy[] }): JSX.Element;` rows show two-digit index (`01`), title, `summary`, `discipline`, and link to `/work/{slug}`.

- [ ] **Step 1:** Implement `WorkList` and the pages per the spec's Site structure section:
  - Home: `h1` name, title, intro; "Selected work" with "View all →" `/work` and `WorkList` of `getFeatured()`; about teaser → `/about`; `currently` line → `/experience`; "Let's talk" with email, LinkedIn, Resume.
  - About: `h1` "About", portrait placeholder box (bordered, labelled `[Portrait]`, fixed aspect 4:5), bracketed paragraphs: story, what I care about, interests.
  - Experience: `h1` "Experience", jobs as a timeline list (dates left, role/company/summary right at `md`), skills by group, education, "Download resume" → `site.resumeHref`.
  - Contact: `h1` "Contact", one line invitation, email, links, resume.
  - `not-found.tsx`: short message and link home.
  - Each page exports `metadata` with its own `title` and `description`.
- [ ] **Step 2:** Add a one-page placeholder `public/resume.pdf` reading "[Resume placeholder]". Add `app/opengraph-image.tsx` using `next/og` `ImageResponse` (1200×630, white background, `site.name` and `site.title` in black, system sans font).
- [ ] **Step 3:** Verify: `npm run lint && npm run typecheck && npm run build`. Expected: success, routes `/`, `/about`, `/experience`, `/contact` listed as static.
- [ ] **Step 4:** Commit: `git commit -m "Add home, about, experience and contact pages"`.

---

### Task 5: Work list and case study pages, route tests

**Files:**
- Create: `app/work/page.tsx`, `app/work/[slug]/page.tsx`, `components/mdx.tsx`, `tests/routes.test.ts`

**Interfaces:**
- Consumes: `getAllCaseStudies`, `getCaseStudy`, `getAdjacent`, `WorkList`, `Container`.
- Produces: `export const mdxComponents` in `components/mdx.tsx`.

- [ ] **Step 1: Write failing route tests** in `tests/routes.test.ts`. They read prerendered HTML from `.next/server/app/` after `npm run build`:
  - `index.html`, `about.html`, `experience.html`, `contact.html`, `work.html` exist and each contains exactly one `<h1`
  - `work/placeholder-strategy.html` and `work/placeholder-design.html` exist; each contains `Why it mattered`, `What I did`, `The call I made`, `What changed`, `What I&#x27;d do differently` (or the unescaped form)
  - the case study with `repo` contains its repo URL; the one without contains no `github.com/` link inside `<main`
  - first case study has a "Next" link and no "Previous" link; the second has "Previous" and no "Next"
  - `_not-found.html` exists
  - `work.html` lists both case studies
  - no built page contains `font-family` with `SF Pro` loaded via `@font-face` (guard: no `.woff`/`.otf` file whose name contains `SF` in `.next/static/media`)
- [ ] **Step 2:** Run `npm run build && npm run test:routes`. Expected: FAIL (work routes missing).
- [ ] **Step 3:** Implement `app/work/page.tsx` (`h1` "Work", `WorkList` of all). Implement `app/work/[slug]/page.tsx`: `generateStaticParams` from `getAllCaseStudies`, `dynamicParams = false`, `notFound()` when `getCaseStudy` is null, `generateMetadata` from title/summary. Layout per the spec's Case study page section: title + summary, summary block (Role, Discipline, Context, Year, Team as a definition list), four quick points with those exact labels, MDX body via `next-mdx-remote/rsc` `MDXRemote` with `mdxComponents`, then "View on GitHub" when `repo`, then prev/next links labelled "Previous" and "Next". Next 15+ `params` is a Promise; await it.
- [ ] **Step 4:** Run `npm test && npm run build && npm run test:routes`. Expected: all PASS; `/work/does-not-exist` is not generated (`dynamicParams = false` makes it 404).
- [ ] **Step 5:** Run `npm run dev`, open each route at desktop and phone widths; check focus outlines, skip link, menu, and that nothing animates. Optionally run the `design-taste-frontend` browser checker as a type/spacing review only.
- [ ] **Step 6:** Commit: `git commit -m "Add work list and case study pages with route tests"`.

---

### Task 6: Deploy readiness

**Files:**
- Modify: `README.md` (deploy section) if needed

- [ ] **Step 1:** Verify the full gate: `npm run lint && npm run typecheck && npm test && npm run build && npm run test:routes`. Expected: all pass.
- [ ] **Step 2:** Push the branch and hand the owner the Vercel steps: import `mattKooGIT/personal-portfolio-website` at vercel.com/new, framework Next.js, defaults; production deploys from `main`, previews from other branches. (The owner does the Vercel import; it needs their account.)
- [ ] **Step 3:** Commit any README change.
