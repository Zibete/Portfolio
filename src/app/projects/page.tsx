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
  const cardMotionDelays = [
    "motion-delay-2",
    "motion-delay-3",
    "motion-delay-4",
    "motion-delay-5",
  ] as const;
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

        <div className="grid gap-4">
          {entries.map((entry, index) => {
            const showcase = getProjectShowcase(entry.slug);
            const hasFlow = hasSolutionFlow(entry.slug);
            const showCover = !hasFlow && !showcase && Boolean(entry.frontmatter.coverImage);

            return (
              <article
                key={entry.slug}
                className={`interactive-card project-card motion-enter ${cardMotionDelays[index] ?? "motion-delay-5"} min-w-0 space-y-5 rounded-[2rem] border border-border/70 p-5 shadow-[0_28px_90px_-60px_rgb(15_23_42_/_0.34)] backdrop-blur-xl sm:p-6 ${entry.frontmatter.featured ? "bg-card/90" : "bg-card/78"}`}
                aria-labelledby={`project-title-${entry.slug}`}
              >
                <div className={`grid min-w-0 items-start gap-5 ${showcase ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : showCover ? "md:grid-cols-[minmax(0,1fr)_14rem] lg:grid-cols-[minmax(0,1fr)_16rem]" : ""}`}>
                  <div className="min-w-0 space-y-3">
                    <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
                      {entry.frontmatter.featured
                        ? "Caso de automatización"
                        : "Caso de estudio"}
                    </p>
                    <h2
                      id={`project-title-${entry.slug}`}
                      className={`font-semibold tracking-tight text-foreground [font-family:var(--font-display)] ${entry.frontmatter.featured ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}
                    >
                      {entry.frontmatter.title}
                    </h2>
                    <p className="max-w-3xl text-base leading-7 text-muted-foreground">
                      {entry.frontmatter.summary}
                    </p>
                    {entry.slug === "migrar-sap-portfolio" ? (
                      <div className="grid gap-2 sm:grid-cols-2">
                        <div className="rounded-xl border border-border/70 bg-background/65 px-4 py-3">
                          <p className="font-mono text-2xl font-semibold tabular-nums text-foreground">{migrarSapImpact.observed.share}</p>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground">Del volumen mensual de la unidad en SAP FI · PAE / AXION</p>
                        </div>
                        <div className="rounded-xl border border-border/70 bg-background/65 px-4 py-3">
                          <p className="font-mono text-2xl font-semibold tabular-nums text-foreground">{migrarSapImpact.estimated.reduction}</p>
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

                  {showcase ? <ProjectShowcase showcase={showcase} title={entry.frontmatter.title} sizes="(min-width: 1152px) 480px, (min-width: 1024px) calc(50vw - 82px), (min-width: 640px) calc(100vw - 106px), calc(100vw - 90px)" /> : null}
                  {showCover && entry.frontmatter.coverImage ? (
                    <div className="w-full overflow-hidden rounded-[1.5rem] border border-border/70 bg-background/72 shadow-[0_18px_48px_-42px_rgb(15_23_42_/_0.28)] dark:bg-background/10">
                      <div className="relative aspect-[16/9] w-full">
                        <Image
                          src={entry.frontmatter.coverImage}
                          alt={
                            entry.frontmatter.coverImageAlt ??
                            `Vista ilustrativa del proyecto ${entry.frontmatter.title}`
                          }
                          fill
                          sizes="(min-width: 1024px) 16rem, (min-width: 768px) 14rem, 100vw"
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
                    <Link href={`/projects/${entry.slug}`} aria-label={`Ver caso completo: ${entry.frontmatter.title}`}>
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
