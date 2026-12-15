import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

// strictObject: a misspelled key (e.g. "Repo:") fails instead of being ignored.
const frontmatterSchema = z.strictObject({
  title: z.string().min(1),
  slug: z.string().min(1),
  summary: z.string().min(1),
  role: z.string().min(1),
  discipline: z.string().min(1),
  context: z.string().min(1),
  year: z.union([z.string().min(1), z.number()]).transform(String),
  team: z.string().min(1),
  tags: z.array(z.string()),
  featured: z.boolean(),
  order: z.number(),
  cover: z.string().optional(),
  repo: z.url().optional(),
  // A short silent screen recording for the home carousel, and the still shown before it loads.
  video: z.string().optional(),
  poster: z.string().optional(),
  quick: z.strictObject({
    whyItMattered: z.string().min(1),
    whatIDid: z.string().min(1),
    theCall: z.string().min(1),
    whatChanged: z.string().min(1),
  }),
});

export type CaseStudy = z.infer<typeof frontmatterSchema> & {
  /** Raw MDX without the frontmatter block. */
  body: string;
};

const MAX_FEATURED = 3;

// The site's own content folder is a fixed path so the bundler traces only
// content/work. A custom folder (used by tests) skips tracing.
function listFiles(dir?: string): string[] {
  return dir
    ? fs.readdirSync(/*turbopackIgnore: true*/ dir)
    : fs.readdirSync(path.join(process.cwd(), "content", "work"));
}

function readFile(file: string, dir?: string): string {
  return dir
    ? fs.readFileSync(/*turbopackIgnore: true*/ path.join(dir, file), "utf8")
    : fs.readFileSync(path.join(process.cwd(), "content", "work", file), "utf8");
}

function readCaseStudy(file: string, dir?: string): CaseStudy {
  const { data, content } = matter(readFile(file, dir));
  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => `${issue.path.join(".") || "(root)"} ${issue.message}`)
      .join("; ");
    throw new Error(`${file}: ${issues}`);
  }
  const expectedSlug = path.basename(file, ".mdx");
  if (parsed.data.slug !== expectedSlug) {
    throw new Error(
      `${file}: slug "${parsed.data.slug}" must match the file name "${expectedSlug}"`,
    );
  }
  return { ...parsed.data, body: content.trimStart() };
}

export function getAllCaseStudies(dir?: string): CaseStudy[] {
  return listFiles(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => readCaseStudy(file, dir))
    .sort((a, b) => a.order - b.order);
}

export function getCaseStudy(slug: string, dir?: string): CaseStudy | null {
  return getAllCaseStudies(dir).find((study) => study.slug === slug) ?? null;
}

export function getFeatured(dir?: string): CaseStudy[] {
  return getAllCaseStudies(dir)
    .filter((study) => study.featured)
    .slice(0, MAX_FEATURED);
}

export function getAdjacent(
  slug: string,
  dir?: string,
): { prev: CaseStudy | null; next: CaseStudy | null } {
  const all = getAllCaseStudies(dir);
  const index = all.findIndex((study) => study.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return { prev: all[index - 1] ?? null, next: all[index + 1] ?? null };
}
