import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AsciiBackground } from "@/components/ascii-background";

describe("AsciiBackground", () => {
  it("is a decorative canvas fixed behind the page", () => {
    const { container } = render(<AsciiBackground />);
    const canvas = container.querySelector("canvas");
    expect(canvas).not.toBeNull();
    expect(canvas!.getAttribute("aria-hidden")).toBe("true");
    expect(canvas!.className).toContain("ascii-bg");
  });
});
