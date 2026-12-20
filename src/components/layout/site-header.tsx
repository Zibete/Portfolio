"use client";

import Link from "next/link";
import { Download, Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/shared/container";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import type { SiteNavItem } from "@/types/site";

export function SiteHeader({ name, navItems }: { name: string; navItems: SiteNavItem[] }) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState("");
  const sections = navItems.filter((item) => !item.download && !item.external);
  const download = navItems.find((item) => item.download);

  useEffect(() => {
    if (pathname !== "/" || !("IntersectionObserver" in window)) return;
    const nodes = ["inicio", ...navItems.map((item) => item.href.split("#")[1]).filter(Boolean)]
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    const footer = document.querySelector("footer");
    let observer: IntersectionObserver | undefined;
    let footerObserver: IntersectionObserver | undefined;

    const readingLine = () => {
      const sticky = headerRef.current && getComputedStyle(headerRef.current).position === "sticky";
      return Math.max(sticky ? headerRef.current!.offsetHeight + 12 : 24, Math.round(window.innerHeight * 0.18));
    };
    const update = () => {
      if (footer && footer.getBoundingClientRect().bottom <= window.innerHeight + 2) {
        setActiveSection("contact");
        return;
      }
      const line = readingLine();
      const current = [...nodes].reverse().find((node) => node.getBoundingClientRect().top <= line);
      setActiveSection(current?.id ?? "inicio");
    };
    const observe = () => {
      observer?.disconnect();
      footerObserver?.disconnect();
      observer = new IntersectionObserver(update, {
        rootMargin: `-${readingLine()}px 0px 0px 0px`,
        threshold: 0,
      });
      nodes.forEach((node) => observer?.observe(node));
      if (footer) {
        footerObserver = new IntersectionObserver(update, { threshold: [0, 1] });
        footerObserver.observe(footer);
      }
      update();
    };

    observe();
    window.addEventListener("resize", observe);
    window.addEventListener("hashchange", update);
    return () => {
      observer?.disconnect();
      footerObserver?.disconnect();
      window.removeEventListener("resize", observe);
      window.removeEventListener("hashchange", update);
    };
  }, [pathname, navItems]);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };
  const renderLinks = (mobile: boolean) => sections.map((item) => {
    const isActive = pathname === "/"
      ? activeSection === item.href.split("#")[1]
      : pathname.startsWith("/projects/") && item.href === "/#projects";

    return (
      <a
        key={item.href}
        href={item.href}
        aria-current={isActive ? (pathname === "/" ? "location" : "true") : undefined}
        data-active={isActive ? "true" : "false"}
        className={`nav-pill min-h-11 text-sm font-medium whitespace-nowrap ${mobile ? "justify-start px-3" : "px-2 lg:text-xs xl:px-3 xl:text-[0.8rem]"}`}
        onClick={mobile ? closeMenu : undefined}
      >
        {item.label}
      </a>
    );
  });

  return (
    <header ref={headerRef} className="site-header top-0 z-50 py-3">
      <Container className="max-w-[78rem] px-3 sm:px-6 lg:px-6">
        <div className="relative rounded-2xl border border-border bg-card/95 px-3 py-2.5 shadow-lg backdrop-blur-md sm:px-4 lg:rounded-3xl lg:px-5">
          <div className="flex min-w-0 items-center justify-between gap-2 pr-14 lg:gap-3 lg:pr-0">
            <Link prefetch={false} href="/#inicio" className="group flex min-h-11 shrink-0 items-center gap-2">
              <span className="text-xl font-semibold tracking-tight text-signal [font-family:var(--font-display)]">MP</span>
              <span className="sr-only text-sm font-semibold text-foreground group-hover:text-signal sm:not-sr-only sm:inline">{name}</span>
              <span className="sr-only">Inicio</span>
            </Link>

            <nav aria-label="Navegación principal" className="hidden min-w-0 items-center gap-0.5 lg:flex">
              {renderLinks(false)}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              {download ? (
                <Button asChild className="min-h-11 rounded-full px-3">
                  <a href={download.href} download={download.download || undefined} aria-label={download.label}>
                    <span className="xl:hidden">CV</span><span className="hidden xl:inline">{download.label}</span>
                    <Download aria-hidden="true" />
                  </a>
                </Button>
              ) : null}
              <ThemeToggle />
            </div>
          </div>

          <details ref={menuRef} className="lg:hidden" onKeyDown={(event) => {
            if (event.key === "Escape" && menuRef.current?.open) {
              closeMenu();
              summaryRef.current?.focus();
            }
          }}>
            <summary ref={summaryRef} className="absolute right-3 top-2.5 flex size-11 cursor-pointer list-none items-center justify-center rounded-lg border border-border bg-background text-foreground hover:text-signal [&::-webkit-details-marker]:hidden" aria-label="Navegación principal">
              <Menu aria-hidden="true" className="size-5" />
            </summary>
            <nav aria-label="Navegación principal móvil" className="mt-3 grid gap-1 border-t border-border pt-3">
              {renderLinks(true)}
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
