export function Container({
  width = "wide",
  className = "",
  children,
}: {
  width?: "reading" | "wide";
  className?: string;
  children: React.ReactNode;
}) {
  const max = width === "reading" ? "max-w-reading" : "max-w-wide";
  return <div className={`mx-auto w-full ${max} px-6 ${className}`}>{children}</div>;
}
