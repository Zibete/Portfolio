import { getProjectShowcase, ProjectShowcase } from "@/components/projects/project-showcase";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hasSolutionFlow, SolutionFlow } from "@/components/projects/solution-flow";
import { Container } from "@/components/shared/container";
import { PageIntro } from "@/components/shared/page-intro";
import { TagChip } from "@/components/shared/tag-chip";
import { Button } from "@/components/ui/button";
import { migrarSapImpact } from "@/content/site/migrar-sap-impact";
import { hasProjectMdxModule } from "@/content/projects/registry";
import { getPublishedProjectEntries } from "@/lib/mdx";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Proyectos",
  description:
    "Casos de estudio de automatización financiera, integraciones y desarrollo de software, con resultados y límites explícitos.",
  pathname: "/projects",
});

export default async function ProjectsPage() {
  const entries = (await getPublishedProjectEntries()).filter((entry) =>
    hasProjectMdxModule(entry.slug),
  );

  return (
    <section className="pt-8 pb-10 sm:pt-10 sm:pb-13">
      <Container className="space-y-6">
        <PageIntro
          eyebrow="Proyectos"
          title="Casos de estudio reales."
          description="Casos de automatización, integración de sistemas y desarrollo de software. Cada proyecto explica el problema, las decisiones técnicas, la evidencia disponible y sus límites."
        />

        <div className="reveal-group grid items-start gap-4 lg:grid-cols-2">
          {entries.map((entry) => {
            const showcase = getProjectShowcase(entry.slug);
            const hasFlow = hasSolutionFlow(entry.slug);
            const showCover = !hasFlow && !showcase && Boolean(entry.frontmatter.coverImage);

            const wide = entry.frontmatter.featured || entry.slug === "finance-toolkit" || entry.slug === "mail-merge-zb";

            return (
              <article
                key={entry.slug}
                className={`interactive-card project-card surface-panel min-w-0 space-y-5 p-5 sm:p-6 ${wide ? "lg:col-span-2" : ""}`}
                aria-labelledby={`project-title-${entry.slug}`}
              >
                <div className={`grid min-w-0 items-start gap-5 ${wide && showcase ? "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center" : ""}`}>
                  <div className="min-w-0 space-y-3">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal">
                      {entry.frontmatter.featured
                        ? "Caso de automatización"
                        : "Caso de estudio"}
                    </p>
                    <h2
                      id={`project-title-${entry.slug}`}
                      className={`font-semibold leading-tight tracking-tight text-foreground [font-family:var(--font-display)] ${wide ? "text-3xl sm:text-4xl" : "text-2xl"}`}
                    >
                      {entry.frontmatter.title}
                    </h2>
                    <p className="max-w-3xl text-base leading-7 text-muted-foreground">
                      {entry.frontmatter.summary}
                    </p>
                    {entry.slug === "migrar-sap-portfolio" ? (
                      <div className="grid gap-2 sm:grid-cols-2">
                        <div className="surface-inset px-4 py-3">
                          <p className="font-mono text-2xl font-semibold tabular-nums text-signal">{migrarSapImpact.observed.share}</p>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground">Del volumen mensual de la unidad en SAP FI · PAE / AXION</p>
                        </div>
                        <div className="surface-inset px-4 py-3">
                          <p className="font-mono text-2xl font-semibold tabular-nums text-signal">{migrarSapImpact.estimated.reduction}</p>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground">Menos tiempo estimado por caso comparable · {migrarSapImpact.estimated.before} → {migrarSapImpact.estimated.after}</p>
                        </div>
                      </div>
                    ) : null}
                    <div className="flex flex-wrap gap-2">
                      {(entry.frontmatter.stack ?? entry.frontmatter.tags ?? [])
                        .slice(0, 6)
                        .map((item) => (
                          <TagChip key={item} label={item} />
                        ))}
                    </div>
                  </div>

                  {showcase ? <ProjectShowcase showcase={showcase} title={entry.frontmatter.title} sizes={wide ? "(min-width: 1152px) 610px, (min-width: 1024px) 55vw, calc(100vw - 90px)" : undefined} /> : null}
                  {showCover && entry.frontmatter.coverImage ? (
                    <div className="surface-inset w-full overflow-hidden">
                      <div className="relative aspect-[16/9] w-full">
                        <Image
                          src={entry.frontmatter.coverImage}
                          alt={
                            entry.frontmatter.coverImageAlt ??
                            `Vista ilustrativa del proyecto ${entry.frontmatter.title}`
                          }
                          fill
                          sizes={wide ? "(min-width: 1152px) 1040px, calc(100vw - 90px)" : "(min-width: 1024px) 45vw, calc(100vw - 90px)"}
                          className={`${entry.frontmatter.coverImageFit === "contain" ? "object-contain" : "object-cover"} object-center`}
                        />
                      </div>
                    </div>
                  ) : null}
                </div>

                {hasFlow && !showcase ? <SolutionFlow slug={entry.slug} /> : null}

                <div className="flex flex-col gap-4 border-t border-border/70 pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <dl className="min-w-0 space-y-1 text-sm leading-6 text-muted-foreground">
                    {entry.frontmatter.role ? (
                      <div>
                        <dt className="inline font-medium text-foreground">Rol: </dt>
                        <dd className="inline">{entry.frontmatter.role}</dd>
                      </div>
                    ) : null}
                    {entry.frontmatter.year ? (
                      <div>
                        <dt className="inline font-medium text-foreground">Período: </dt>
                        <dd className="inline">{entry.frontmatter.year}</dd>
                      </div>
                    ) : null}
                  </dl>
                  <Button asChild className="min-h-10 w-full sm:w-fit">
                    <Link prefetch={false} href={`/projects/${entry.slug}`} aria-label={`Ver caso completo: ${entry.frontmatter.title}`}>
                      Ver caso completo
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
