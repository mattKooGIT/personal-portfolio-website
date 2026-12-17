import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClickSparks } from "@/components/click-sparks";

describe("ClickSparks", () => {
  it("is a decorative overlay canvas", () => {
    const { container } = render(<ClickSparks />);
    const canvas = container.querySelector("canvas");
    expect(canvas?.getAttribute("aria-hidden")).toBe("true");
    expect(canvas?.className).toContain("click-sparks");
  });
});
