import type { ReactNode } from "react";
import { siteConfig } from "@/content/site/site-config";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PointerSpotlight } from "@/components/shared/pointer-spotlight";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

interface SiteShellProps {
  children: ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-background focus:px-4 focus:py-3 focus:font-medium focus:text-foreground">
        Saltar al contenido
      </a>
      <SiteHeader name={siteConfig.name} navItems={siteConfig.navItems} />
      <main id="main-content" tabIndex={-1} className="relative min-w-0 flex-1">{children}</main>
      <SiteFooter />
      <ScrollReveal />
      <PointerSpotlight />
    </div>
  );
}
