import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { StickyCtaMobile } from "@/components/StickyCtaMobile";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500"],
});

const SITE_URL = "https://siteforge.sg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "SiteForge — Modern Websites for Singapore Small Businesses",
  description:
    "Fixed-price websites delivered in 7 days. Singapore-based web studio building fast, modern sites for small businesses. From S$700.",
  keywords: [
    "Singapore web design",
    "small business website",
    "fixed price website",
    "Next.js website",
    "Singapore web developer",
  ],
  authors: [{ name: "SiteForge" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_SG",
    url: SITE_URL,
    siteName: "SiteForge",
    title: "SiteForge — Modern Websites for Singapore Small Businesses",
    description:
      "Fixed-price websites delivered in 7 days. From S$700. Singapore-based.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SiteForge — Modern Websites for Singapore Small Businesses",
    description:
      "Fixed-price websites delivered in 7 days. From S$700. Singapore-based.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${fraunces.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollProgress />
          {children}
          <StickyCtaMobile />
        </ThemeProvider>
      </body>
    </html>
  );
}
