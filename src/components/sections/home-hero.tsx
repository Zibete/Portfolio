import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site/site-config";

export function HomeHero() {
  const { primaryCta, secondaryCta } = siteConfig.hero;

  return (
    <section className="pb-3 pt-6 sm:pb-4 sm:pt-8">
      <Container className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)]">
        <div className="spotlight-card surface-panel flex min-w-0 flex-col justify-center gap-5 p-5 sm:p-8">
          <div className="space-y-4">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal">
                {siteConfig.hero.eyebrow}
              </p>
              <p className="text-sm text-muted-foreground">
                {siteConfig.hero.statusBadge}
              </p>
            </div>

            <h1 className="text-[clamp(2.5rem,5.3vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-foreground [font-family:var(--font-display)] sm:text-6xl">
              {siteConfig.name}
            </h1>

            <div className="max-w-2xl space-y-4">
              <p className="text-xl font-medium leading-snug text-foreground sm:text-[1.7rem]">
                {siteConfig.hero.title}
              </p>
              <p className="text-base leading-7 text-muted-foreground">
                {siteConfig.hero.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button asChild size="lg" className="px-3 sm:px-4">
              {primaryCta.download || primaryCta.external ? (
                <a
                  href={primaryCta.href}
                  download={primaryCta.download || undefined}
                  target={primaryCta.external ? "_blank" : undefined}
                  rel={primaryCta.external ? "noreferrer" : undefined}
                >
                  {primaryCta.label}
                  <ArrowRight />
                </a>
              ) : (
                <Link prefetch={false} href={primaryCta.href}>
                  {primaryCta.label}
                  <ArrowRight />
                </Link>
              )}
            </Button>
            <Button asChild size="lg" variant="outline" className="px-3 sm:px-4">
              {secondaryCta.download || secondaryCta.external ? (
                <a
                  href={secondaryCta.href}
                  download={secondaryCta.download || undefined}
                  target={secondaryCta.external ? "_blank" : undefined}
                  rel={secondaryCta.external ? "noreferrer" : undefined}
                >
                  {secondaryCta.label}
                  <Download />
                </a>
              ) : (
                <Link prefetch={false} href={secondaryCta.href}>
                  {secondaryCta.label}
                  <ArrowRight />
                </Link>
              )}
            </Button>
          </div>

          <p className="border-l-2 border-signal/70 pl-3 text-sm leading-6 text-muted-foreground">
            {siteConfig.hero.impactStatement}
          </p>
        </div>

        <div className="mx-auto w-full max-w-[16rem] self-center sm:max-w-[19rem] lg:col-start-2 lg:row-start-1 lg:max-w-[20rem]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src={siteConfig.assets.profileImagePath}
              alt={siteConfig.assets.profileImageAlt}
              fill
              loading="eager"
              sizes="(min-width: 1024px) 320px, (min-width: 640px) 304px, 256px"
              className="object-cover"
            />
          </div>
        </div>

      </Container>
    </section>
  );
}
