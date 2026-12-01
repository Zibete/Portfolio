import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { siteConfig } from "@/content/site/site-config";
import { getAbsoluteUrl, getSiteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${siteConfig.name} | Automatización y software`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: `Portfolio de ${siteConfig.name}`,
  alternates: {
    canonical: "/",
  },
  keywords: [
    siteConfig.name,
    "Automation Developer",
    "Software Developer",
    "Automatización financiera",
    "Python",
    "Excel VBA",
    "Integraciones empresariales",
    "Finance Operations",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: getAbsoluteUrl("/"),
    siteName: `${siteConfig.name} | Automatización y software`,
    title: `${siteConfig.name} | Automatización y software`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.assets.ogImagePath,
        alt: siteConfig.assets.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Automatización y software`,
    description: siteConfig.description,
    images: [siteConfig.assets.ogImagePath],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d1324" },
    { media: "(prefers-color-scheme: light)", color: "#f3f5fb" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn(manrope.variable, spaceGrotesk.variable)}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider defaultTheme={siteConfig.defaultTheme}>
          <SiteShell>{children}</SiteShell>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
