import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MobileMenu } from "@/components/mobile-menu";
import { navItems } from "@/components/nav-items";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: React.ComponentProps<"a">) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

function setup() {
  const user = userEvent.setup();
  render(<MobileMenu items={navItems} />);
  const button = screen.getByRole("button", { name: "Menu" });
  return { user, button };
}

describe("MobileMenu", () => {
  it("starts closed with no links shown", () => {
    const { button } = setup();
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });

  it("opens from the keyboard and lists the nav in order", async () => {
    const { user, button } = setup();
    button.focus();
    await user.keyboard("{Enter}");
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("link").map((a) => a.textContent)).toEqual([
      "Work",
      "About",
      "Experience",
      "Resume",
    ]);
  });

  it("opens the resume PDF in a new tab instead of sliding to a page", async () => {
    const { user, button } = setup();
    await user.click(button);
    const resume = screen.getByRole("link", { name: "Resume" });
    expect(resume).toHaveAttribute("href", "/resume.pdf");
    expect(resume).toHaveAttribute("target", "_blank");
  });

  it("closes on Escape and returns focus to the button", async () => {
    const { user, button } = setup();
    await user.click(button);
    await user.keyboard("{Escape}");
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveFocus();
  });

  it("closes when a link is chosen", async () => {
    const { user, button } = setup();
    await user.click(button);
    await user.click(screen.getByRole("link", { name: "About" }));
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});
