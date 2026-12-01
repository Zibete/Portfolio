import { getProjectShowcase, ProjectShowcase } from "@/components/projects/project-showcase";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { SolutionFlow } from "@/components/projects/solution-flow";
import { PageAside } from "@/components/shared/page-aside";
import { Container } from "@/components/shared/container";
import { PageIntro } from "@/components/shared/page-intro";
import { PageSection } from "@/components/shared/page-section";
import { TagChip } from "@/components/shared/tag-chip";
import { Button } from "@/components/ui/button";
import {
  getProjectMdxModule,
  hasProjectMdxModule,
} from "@/content/projects/registry";
import {
  getProjectEntryBySlug,
  getPublishedProjectEntries,
} from "@/lib/mdx";
import { getAbsoluteUrl } from "@/lib/site";
import { siteConfig } from "@/content/site/site-config";

interface ProjectDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const entries = await getPublishedProjectEntries();

  return entries
    .filter((entry) => hasProjectMdxModule(entry.slug))
    .map((entry) => ({
      slug: entry.slug,
    }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getProjectEntryBySlug(slug);

  if (!entry || entry.frontmatter.published === false) {
    return {
      title: "Proyecto no encontrado",
    };
  }

  const showcase = getProjectShowcase(entry.slug);
  const image = showcase?.src ?? entry.frontmatter.coverImage ?? "/og/preview.png";

  return {
    title: entry.frontmatter.title,
    description: entry.frontmatter.summary,
    alternates: {
      canonical: `/projects/${entry.slug}`,
    },
    openGraph: {
      title: entry.frontmatter.title,
      description: entry.frontmatter.summary,
      url: getAbsoluteUrl(`/projects/${entry.slug}`),
      images: [
        {
          url: image,
          alt: showcase?.alt ?? (entry.frontmatter.coverImage
            ? (entry.frontmatter.coverImageAlt ??
              `Vista del proyecto ${entry.frontmatter.title}`)
            : siteConfig.assets.ogImageAlt),
        },
      ],
    },
    twitter: {
      title: entry.frontmatter.title,
      description: entry.frontmatter.summary,
      images: [image],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const asideMotionDelays = [
    "motion-delay-2",
    "motion-delay-3",
    "motion-delay-4",
    "motion-delay-5",
  ] as const;
  const { slug } = await params;
  const [entry, projectModule] = await Promise.all([
    getProjectEntryBySlug(slug),
    getProjectMdxModule(slug),
  ]);

  if (!entry || entry.frontmatter.published === false || !projectModule) {
    notFound();
  }

  const showcase = getProjectShowcase(entry.slug);
  const ProjectContent = projectModule.default;
  const taxonomy = entry.frontmatter.stack ?? entry.frontmatter.tags ?? [];
  const githubUrl = entry.frontmatter.githubUrl;
  const hasGitHubBlock = Boolean(githubUrl || entry.frontmatter.demoUrl);

  return (
    <section className="py-12 sm:py-20">
      <Container className="space-y-8">
        <div className="space-y-6">
          <Button variant="ghost" asChild className="w-fit">
            <Link href="/projects">
              <ArrowLeft />
              Volver a proyectos
            </Link>
          </Button>

          <PageIntro
            eyebrow={
              entry.frontmatter.featured
                ? "Proyecto principal"
                : "Caso de estudio"
            }
            title={entry.frontmatter.title}
            description={entry.frontmatter.summary}
          >
            {taxonomy.slice(0, 8).map((item) => (
              <TagChip
                key={item}
                label={item}
              />
            ))}
          </PageIntro>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <PageSection contentClassName="space-y-6">
            {showcase ? <ProjectShowcase showcase={showcase} title={entry.frontmatter.title} sizes="(min-width: 1152px) 768px, (min-width: 1024px) calc(100vw - 384px), calc(100vw - 48px)" /> : entry.frontmatter.coverImage ? (
              <div className="interactive-card-subtle overflow-hidden rounded-[1.75rem] border border-border/70 bg-background/72 shadow-[0_18px_48px_-42px_rgb(15_23_42_/_0.28)] dark:bg-background/10">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={entry.frontmatter.coverImage}
                    alt={
                      entry.frontmatter.coverImageAlt ??
                      `Captura del proyecto ${entry.frontmatter.title}`
                    }
                    fill
                    sizes="(min-width: 1024px) 48rem, 100vw"
                    className={`${entry.frontmatter.coverImageFit === "contain" ? "object-contain" : "object-cover"} object-center`}
                  />
                </div>
              </div>
            ) : null}
            <SolutionFlow slug={entry.slug} />
            <ProjectContent />
            <div className="flex flex-wrap gap-3 border-t border-border/70 pt-6">
              <Button asChild className="min-h-10"><Link href="/contact">Contactar</Link></Button>
              <Button variant="outline" asChild className="min-h-10"><a href={siteConfig.assets.cvFilePath} download>Descargar CV</a></Button>
            </div>
          </PageSection>

          <div className="grid gap-4 lg:sticky lg:top-32">
            <PageAside
              eyebrow="Rol"
              description={entry.frontmatter.role ?? "Pendiente de definir"}
              delayClassName={`motion-enter ${asideMotionDelays[0]}`}
            />

            <PageAside
              eyebrow="Período"
              description={entry.frontmatter.year ?? "Pendiente de definir"}
              delayClassName={`motion-enter ${asideMotionDelays[1]}`}
            />

            <PageAside
              eyebrow="Stack principal"
              description={
                entry.frontmatter.stack?.slice(0, 4).join(" / ") ??
                "Pendiente de definir"
              }
              delayClassName={`motion-enter ${asideMotionDelays[2]}`}
            />

            {hasGitHubBlock ? (
              <PageAside
                eyebrow="GitHub"
                delayClassName={`motion-enter ${asideMotionDelays[3]}`}
              >
                <div className="space-y-4 text-sm leading-6 text-muted-foreground">
                  <div className="flex flex-col gap-2">
                    {githubUrl ? (
                      <Button variant="outline" asChild className="w-full">
                        <Link href={githubUrl} target="_blank" rel="noreferrer">
                          Ver repositorio
                        </Link>
                      </Button>
                    ) : null}
                    {entry.frontmatter.demoUrl ? (
                      <Button variant="ghost" asChild className="w-full">
                        <Link
                          href={entry.frontmatter.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Ver demo
                        </Link>
                      </Button>
                    ) : null}
                  </div>
                </div>
              </PageAside>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
