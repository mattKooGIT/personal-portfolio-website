import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { mdxComponents } from "@/components/mdx";

describe("case study Markdown", () => {
  it("renders a # heading as a second-level heading so each page keeps one h1", () => {
    const H1 = mdxComponents.h1 as React.ComponentType<React.ComponentProps<"h1">>;
    render(<H1>Section</H1>);
    expect(screen.getByRole("heading", { level: 2, name: "Section" })).toBeInTheDocument();
  });
});
