import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { TagChip } from "@/components/shared/tag-chip";
import { profileContent } from "@/content/site/profile-content";
import type { ContentEntry, ExperienceFrontmatter } from "@/types/content";

export function ProfileExperience({ entries }: { entries: ContentEntry<ExperienceFrontmatter>[] }) {
  const { about, experience } = profileContent;

  return (
    <div className="landing-band">
      <Container className="space-y-12 sm:space-y-16">
        <section id="about" tabIndex={-1} aria-labelledby="about-title">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
            <div className="space-y-4">
              <p className="section-kicker">{about.eyebrow}</p>
              <h2 id="about-title" className="section-heading">{about.title}</h2>
              <p className="text-base leading-7 text-muted-foreground sm:text-lg">{about.description}</p>
              <p className="text-base leading-7 text-muted-foreground">{about.highlightSection.description}</p>
            </div>
            <dl className="space-y-4 border-l-2 border-signal/60 pl-5">
              {about.aside.items.map((item) => (
                <div key={item.title}>
                  <dt className="text-sm font-semibold text-foreground">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {about.highlights.map((item) => (
              <div key={item.title} className="border-t border-border pt-4">
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="experience" tabIndex={-1} aria-labelledby="experience-title" className="border-t border-border pt-10 sm:pt-12">
          <p className="section-kicker">{experience.eyebrow}</p>
          <h2 id="experience-title" className="section-heading mt-3">{experience.title}</h2>
          <p className="section-lead">{experience.description}</p>
          <ol className="ml-2 mt-8 space-y-8 border-l-2 border-signal/40 pl-6 sm:ml-3 sm:pl-8">
            {entries.map((entry) => (
              <li key={entry.slug} className="relative min-w-0">
                <span aria-hidden="true" className="absolute -left-[31px] top-2 size-3 rounded-full border-2 border-signal bg-background sm:-left-[39px]" />
                <article className="min-w-0 space-y-3">
                  {entry.frontmatter.company ? <p className="text-sm font-semibold text-signal">{entry.frontmatter.company}</p> : null}
                  {entry.frontmatter.period ? <p className="text-sm text-muted-foreground">{entry.frontmatter.period}</p> : null}
                  <h3 className="text-xl font-semibold leading-tight tracking-tight text-foreground [font-family:var(--font-display)] sm:text-2xl">{entry.frontmatter.title}</h3>
                  <p className="max-w-3xl text-base leading-7 text-muted-foreground">{entry.frontmatter.summary}</p>
                  {entry.frontmatter.focus?.length ? (
                    <div className="flex flex-wrap gap-2">
                      {entry.frontmatter.focus.map((item) => <TagChip key={item} label={item} />)}
                    </div>
                  ) : null}
                </article>
              </li>
            ))}
          </ol>
          <div className="mt-8 max-w-3xl space-y-2 border-t border-border pt-5">
            <p className="text-sm leading-6 text-muted-foreground">{experience.aside.description}</p>
            <Link href="/projects/migrar-sap-portfolio" prefetch={false} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline underline-offset-4">
              Ver evidencia del caso de cuentas a pagar <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
