# Saved design: scroll-driven work carousel

Not in use yet. Switch it on once there are **3 or more featured projects**.
Until then, the home page uses the numbered list (`WorkList`).

## What it does

- **Desktop:** "Selected work" pins in place while you scroll, and the projects slide sideways. The project in focus stays bright and the others fade back. A counter ("01 / 03") and a thin progress line fill as you go. It ends on a large "All work →" link, then releases into the rest of the page.
- **Phones and reduced motion:** a row you swipe through, one card at a time, with no pinning.
- **Cards:** a silent looping product video (16:10) that plays only while on screen, with the number, title, discipline and one-line outcome underneath. On hover the video zooms in slightly. Until a project has a video, it shows a grey "[Product video]" box.

## Where it lives

- Component: `components/work-carousel.tsx` (tests in `tests/work-carousel.test.tsx`)
- Styles: the "Home: work carousel" block in `app/globals.css`
- Smooth scroll is already synced with GSAP ScrollTrigger in `components/smooth-scroll.tsx`.

## Switching it on

In `app/page.tsx`, replace the "Selected work" `<Container>…</Container>` block with:

```tsx
<WorkCarousel items={featured} />
```

and import it with `import { WorkCarousel } from "@/components/work-carousel";`.

## Adding a product video to a project

1. Put the files in `public/work/`, e.g. `bankshot.mp4` and `bankshot.jpg`.
2. Add to that case study's frontmatter in `content/work/`:

   ```yaml
   video: "/work/bankshot.mp4"
   poster: "/work/bankshot.jpg"
   ```

3. Aim for 8–15 seconds, MP4, about 1600px wide, no sound, under about 3 MB.
