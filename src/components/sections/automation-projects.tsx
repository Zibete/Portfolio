import Link from "next/link";
import { ArrowRight, ArrowUpRight, Workflow } from "lucide-react";
import { Container } from "@/components/shared/container";
import { TagChip } from "@/components/shared/tag-chip";
import { Button } from "@/components/ui/button";
import { SolutionFlow } from "@/components/projects/solution-flow";
import type { ContentEntry, ProjectFrontmatter } from "@/types/content";

const selection = ["finance-toolkit", "reportbridge", "consulta-colppy", "mail-merge-zb"] as const;

const evidence = {
  "finance-toolkit": "Caso conceptual · desarrollo activo",
  reportbridge: "Caso conceptual · validación parcial",
  "consulta-colppy": "Caso descriptivo · pruebas offline",
  "mail-merge-zb": "Repositorio público · piloto informado",
} as const;

export function AutomationProjects({ entries }: { entries: ContentEntry<ProjectFrontmatter>[] }) {
  return (
    <section className="py-6 sm:py-8" aria-labelledby="automation-projects-title">
      <Container>
        <div className="mb-5 space-y-2">
          <div className="flex items-center gap-2.5">
            <Workflow aria-hidden="true" className="size-6 shrink-0 text-signal" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Soluciones empresariales</p>
          </div>
          <h2 id="automation-projects-title" className="text-2xl font-semibold tracking-tight text-foreground [font-family:var(--font-display)] sm:text-3xl">Automatización e integraciones</h2>
          <p className="max-w-3xl text-sm leading-6 text-muted-foreground">Herramientas para procesos financieros, datos y operaciones. Los casos privados se presentan con esquemas conceptuales; el código público se enlaza cuando está disponible.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {selection.map((slug) => {
            const entry = entries.find((item) => item.slug === slug);
            if (!entry) return null;
            return (
              <article key={slug} className="interactive-card project-card flex min-w-0 flex-col gap-4 rounded-2xl border border-border/70 bg-card/78 p-5 sm:p-6">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">{evidence[slug]}</p>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground [font-family:var(--font-display)]">{entry.frontmatter.title}</h3>
                  <p className="text-sm leading-6 text-muted-foreground">{entry.frontmatter.summary}</p>
                </div>
                <SolutionFlow slug={slug} compact />
                <div className="flex flex-wrap gap-2">{entry.frontmatter.stack?.slice(0, 4).map((item) => <TagChip key={item} label={item} />)}</div>
                <div className="mt-auto flex flex-wrap gap-2">
                  <Button variant="outline" asChild><Link href={`/projects/${slug}`}>Ver caso completo <ArrowRight /></Link></Button>
                  {slug === "mail-merge-zb" && entry.frontmatter.githubUrl ? <Button variant="ghost" asChild><a href={entry.frontmatter.githubUrl} target="_blank" rel="noreferrer">Código público <ArrowUpRight /></a></Button> : null}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
