import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/content/site/site-config";

export function SiteFooter() {
  return (
    <footer className="closing-surface border-t border-border">
      <Container className="flex flex-wrap items-center justify-between gap-3 py-5 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">{siteConfig.name}</p>
        <nav aria-label="Enlaces del pie de página" className="flex flex-wrap items-center gap-5">
          <Link prefetch={false} href="/#contact" className="inline-flex min-h-11 items-center hover:text-signal">Contacto</Link>
          <Link prefetch={false} href="/#inicio" className="inline-flex min-h-11 items-center gap-2 hover:text-signal">
            Volver al inicio <ArrowUp aria-hidden="true" className="size-4" />
          </Link>
        </nav>
      </Container>
    </footer>
  );
}
