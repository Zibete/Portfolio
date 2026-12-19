import { getProjectShowcase, ProjectShowcase } from "@/components/projects/project-showcase";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Workflow } from "lucide-react";
import { Container } from "@/components/shared/container";
import { TagChip } from "@/components/shared/tag-chip";
import { Button } from "@/components/ui/button";
import { SolutionFlow } from "@/components/projects/solution-flow";
import type { ContentEntry, ProjectFrontmatter } from "@/types/content";

const selection = ["finance-toolkit", "reportbridge", "fiscal-data-lookup", "mail-merge-zb"] as const;

const evidence = {
  "finance-toolkit": "Desarrollo activo · caso descriptivo",
  reportbridge: "Validación parcial · caso descriptivo",
  "fiscal-data-lookup": "Pruebas offline · caso descriptivo",
  "mail-merge-zb": "Repositorio público · piloto informado",
} as const;

export function AutomationProjects({ entries }: { entries: ContentEntry<ProjectFrontmatter>[] }) {
  return (
    <section id="automation-projects" className="py-4 sm:py-6" aria-labelledby="automation-projects-title">
      <Container>
        <div className="mb-5 space-y-2">
          <div className="flex items-center gap-2.5">
            <Workflow aria-hidden="true" className="size-6 shrink-0 text-signal" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal">Soluciones empresariales</p>
          </div>
          <h3 id="automation-projects-title" className="text-3xl font-semibold leading-tight tracking-tight text-foreground [font-family:var(--font-display)] sm:text-4xl">Automatización e integraciones</h3>
          <p className="max-w-3xl text-sm leading-6 text-muted-foreground">Herramientas para procesos financieros, datos y operaciones, con foco en integraciones, controles y trazabilidad.</p>
        </div>
        <div className="reveal-group grid items-start gap-4 lg:grid-cols-2">
          {selection.map((slug) => {
            const entry = entries.find((item) => item.slug === slug);
            if (!entry) return null;
            const showcase = getProjectShowcase(slug);
            const wide = slug === "finance-toolkit" || slug === "mail-merge-zb";
            return (
              <article
                key={slug}
                id={slug}
                className={`interactive-card project-card surface-panel min-w-0 p-5 sm:p-6 ${wide ? "lg:col-span-2" : ""}`}
              >
                <div className={`grid min-w-0 items-start gap-5 ${wide && showcase ? "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start" : ""}`}>
                  <div className="min-w-0 space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-muted-foreground">{evidence[slug]}</p>
                      <h4 className={`font-semibold leading-tight tracking-tight text-foreground [font-family:var(--font-display)] ${wide ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>{entry.frontmatter.title}</h4>
                      <p className="text-sm leading-6 text-muted-foreground sm:text-base">{entry.frontmatter.summary}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">{entry.frontmatter.stack?.slice(0, 4).map((item) => <TagChip key={item} label={item} />)}</div>
                  </div>
                  <div className={wide && showcase ? "min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1" : "min-w-0"}>
                    {showcase ? <ProjectShowcase showcase={showcase} title={entry.frontmatter.title} sizes={wide ? "(min-width: 1152px) 612px, (min-width: 1024px) calc(60vw - 82px), (min-width: 640px) calc(100vw - 100px), calc(100vw - 92px)" : undefined} /> : <SolutionFlow slug={slug} />}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" asChild className="min-h-10"><Link prefetch={false} href={`/projects/${slug}`} aria-label={`Ver caso completo: ${entry.frontmatter.title}`}>Ver caso completo <ArrowRight /></Link></Button>
                    {slug === "mail-merge-zb" && entry.frontmatter.githubUrl ? <Button variant="ghost" asChild className="min-h-10"><a href={entry.frontmatter.githubUrl} aria-label={`Código público: ${entry.frontmatter.title}`} target="_blank" rel="noreferrer">Código público <ArrowUpRight /></a></Button> : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
