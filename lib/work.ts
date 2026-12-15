import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const frontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  summary: z.string().min(1),
  role: z.string().min(1),
  discipline: z.string().min(1),
  context: z.string().min(1),
  year: z.coerce.string().min(1),
  team: z.string().min(1),
  tags: z.array(z.string()),
  featured: z.boolean(),
  order: z.number(),
  cover: z.string().optional(),
  repo: z.url().optional(),
  quick: z.object({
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

const DEFAULT_DIR = path.join(process.cwd(), "content/work");
const MAX_FEATURED = 3;

function readCaseStudy(dir: string, file: string): CaseStudy {
  const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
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

export function getAllCaseStudies(dir: string = DEFAULT_DIR): CaseStudy[] {
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => readCaseStudy(dir, file))
    .sort((a, b) => a.order - b.order);
}

export function getCaseStudy(slug: string, dir: string = DEFAULT_DIR): CaseStudy | null {
  return getAllCaseStudies(dir).find((study) => study.slug === slug) ?? null;
}

export function getFeatured(dir: string = DEFAULT_DIR): CaseStudy[] {
  return getAllCaseStudies(dir)
    .filter((study) => study.featured)
    .slice(0, MAX_FEATURED);
}

export function getAdjacent(
  slug: string,
  dir: string = DEFAULT_DIR,
): { prev: CaseStudy | null; next: CaseStudy | null } {
  const all = getAllCaseStudies(dir);
  const index = all.findIndex((study) => study.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return { prev: all[index - 1] ?? null, next: all[index + 1] ?? null };
}
