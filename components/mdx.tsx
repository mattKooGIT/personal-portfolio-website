import type { MDXComponents } from "mdx/types";

/** How Markdown in case studies renders. Headings in the body start at h2. */
export const mdxComponents: MDXComponents = {
  h2: (props) => <h2 className="mb-4 mt-16 text-2xl md:text-3xl" {...props} />,
  h3: (props) => <h3 className="mb-3 mt-10 text-xl" {...props} />,
  p: (props) => <p className="mt-4" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-5" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-5" {...props} />,
  blockquote: (props) => (
    <blockquote className="my-10 border-l border-fg pl-6 text-xl" {...props} />
  ),
  // eslint-disable-next-line @next/next/no-img-element
  img: ({ alt = "", ...props }) => <img alt={alt} className="my-10 w-full" {...props} />,
};
