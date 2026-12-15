import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Fallback for non-Apple devices; Apple devices use SF Pro from the system.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "[Your name] — Product Designer & Strategist",
    template: "%s — [Your name]",
  },
  description: "Portfolio of [Your name], Product Designer & Strategist.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-dvh flex flex-col">{children}</body>
    </html>
  );
}
