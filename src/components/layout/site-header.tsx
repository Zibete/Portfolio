"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { usePathname } from "next/navigation";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import type { SiteNavItem } from "@/types/site";

export function SiteHeader({ name, navItems }: { name: string; navItems: SiteNavItem[] }) {
  const pathname = usePathname();

  return (
    <header className="top-0 z-50 py-2 lg:sticky">
      <Container className="px-4 sm:px-6 lg:px-8">
        <div className="surface-panel flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5 lg:gap-x-5 lg:px-4">
          <div className="flex w-full items-center justify-between gap-3 lg:w-auto">
            <Link
              prefetch={false}
              href="/"
              className="group flex w-fit shrink-0 flex-col"
            >
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-signal">
                Portfolio
              </span>
              <span className="text-sm font-semibold text-foreground transition-colors duration-200 group-hover:text-signal">
                {name}
              </span>
            </Link>
            <ThemeToggle />
          </div>
          <nav aria-label="Navegación principal" className="flex min-w-0 flex-1 flex-wrap items-center gap-1 lg:justify-end">
            {navItems.map((item) => {
              const isActive = item.download
                ? false
                : item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              const className = cn(
                "nav-pill shrink-0 whitespace-nowrap text-xs sm:text-[0.8rem] font-medium focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
              );

              return item.download || item.external ? (
                <Button
                  key={item.href}
                  asChild
                  className="shrink-0 whitespace-nowrap min-h-9 px-2 sm:px-3.5"
                >
                  <a
                    href={item.href}
                    download={item.download || undefined}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    aria-current={isActive ? "page" : undefined}
                    data-active={isActive ? "true" : "false"}
                    aria-label={item.label}
                  >
                    {item.download ? <><span className="sm:hidden">CV</span><span className="hidden sm:inline">{item.label}</span></> : item.label}
                    <Download />
                  </a>
                </Button>
              ) : (
                <Link
                  prefetch={false}
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  data-active={isActive ? "true" : "false"}
                  className={className}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </Container>
    </header>
  );
}
