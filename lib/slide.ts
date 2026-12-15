export type SlideType = "nav-forward" | "nav-back";

/** Position of each section in the nav, left to right. Case studies sit just after Work. */
function rank(path: string): number {
  if (path === "/") return 0;
  if (path === "/work") return 1;
  if (path.startsWith("/work/")) return 1.5;
  const order = ["/about", "/experience", "/contact"];
  const i = order.indexOf(path);
  return i === -1 ? -1 : 2 + i;
}

/** Pages slide left when moving right along the nav, and right when moving back. */
export function slideDirection(from: string, to: string): SlideType {
  return rank(to) >= rank(from) ? "nav-forward" : "nav-back";
}
