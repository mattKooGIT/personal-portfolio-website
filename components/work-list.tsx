import Link from "next/link";
import type { CaseStudy } from "@/lib/work";

export function WorkList({ items }: { items: CaseStudy[] }) {
  return (
    <ol className="border-t border-line">
      {items.map((study, index) => (
        <li key={study.slug} className="border-b border-line">
          <Link
            href={`/work/${study.slug}`}
            className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 no-underline md:grid-cols-[3rem_14rem_1fr_8rem_auto]"
          >
            <span className="text-[15px] tabular-nums text-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-medium group-hover:underline">{study.title}</span>
            <span className="col-start-2 text-muted md:col-start-auto">{study.summary}</span>
            <span className="hidden text-[15px] text-muted md:block">{study.discipline}</span>
            <span
              aria-hidden="true"
              className="col-start-3 row-start-1 text-muted group-hover:text-fg md:col-start-auto md:row-start-auto"
            >
              →
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
