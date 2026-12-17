import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DustBackground } from "@/components/dust-background";

describe("DustBackground", () => {
  it("is a decorative canvas fixed behind the page", () => {
    const { container } = render(<DustBackground />);
    const canvas = container.querySelector("canvas");
    expect(canvas?.getAttribute("aria-hidden")).toBe("true");
    expect(canvas?.className).toContain("dust-bg");
  });
});
