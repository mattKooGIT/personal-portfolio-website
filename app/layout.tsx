import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { DustBackground } from "@/components/dust-background";
import { ClickSparks } from "@/components/click-sparks";
import { SiteFooter } from "@/components/site-footer";
import { IntroLoader } from "@/components/intro-loader";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";
import { site } from "@/content/site";
import { introInitScript } from "@/lib/intro";
import { themeInitScript } from "@/lib/theme";
import "lenis/dist/lenis.css";
import "./globals.css";

// Fallback for non-Apple devices; Apple devices use SF Pro from the system.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Serif italic accent, used for the title line under the name.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["italic"],
});

export const metadata: Metadata = {
  title: {
    // Home uses site.homeTabTitle; other tabs show just the page's name ("Work", a case study's title).
    default: site.name,
    template: "%s",
  },
  description: `Portfolio of ${site.name}, ${site.title}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable}`}
      // The start-up script sets data-theme before React loads.
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeInitScript + introInitScript,
          }}
        />
      </head>
      <body className="min-h-dvh flex flex-col">
        <DustBackground />
        <ClickSparks />
        <IntroLoader />
        <SmoothScroll />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:z-10 focus:bg-bg focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
