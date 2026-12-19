import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { PageAside } from "@/components/shared/page-aside";
import { PageIntro } from "@/components/shared/page-intro";
import { PageSection } from "@/components/shared/page-section";
import { profileContent } from "@/content/site/profile-content";
import { createPageMetadata } from "@/lib/site";
import { getExperienceEntries } from "@/lib/mdx";
import { siteConfig } from "@/content/site/site-config";

export const metadata = createPageMetadata({
  title: profileContent.about.eyebrow,
  description: profileContent.about.description,
  pathname: "/about",
});

export default async function AboutPage() {
  const { about } = profileContent;
  const milestones = await getExperienceEntries();

  return (
    <section className="pt-8 pb-10 sm:pt-10 sm:pb-14">
      <Container className="space-y-6">
        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <PageIntro
            eyebrow={about.eyebrow}
            title={about.title}
            description={about.description}
          />
          <div className="spotlight-card surface-panel mx-auto w-full max-w-[16rem] p-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted">
              <Image
                src={siteConfig.assets.profileImagePath}
                alt={siteConfig.assets.profileImageAlt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="238px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <div className="min-w-0 space-y-4">
            <PageSection
              title={about.journeySection.title}
              description={about.journeySection.description}
              contentClassName="border-l-2 border-signal/40 pl-6"
            >
              <ol className="space-y-5">
                {milestones.map((entry) => (
                  <li key={entry.slug} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] top-1 size-3 rounded-full border-2 border-signal bg-card"
                    />
                    {entry.frontmatter.period ? (
                      <p className="text-xs font-medium text-primary">
                        {entry.frontmatter.period}
                      </p>
                    ) : null}
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      {entry.frontmatter.title}
                    </p>
                  </li>
                ))}
              </ol>
              <Link
                href="/experience"
                className="mt-6 inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Ver trayectoria completa →
              </Link>
            </PageSection>

            <PageSection
              eyebrow={about.highlightSection.eyebrow}
              title={about.highlightSection.title}
              description={about.highlightSection.description}
              contentClassName="grid gap-4 sm:grid-cols-2"
            >
              {about.highlights.map((item, index) => (
                <div
                  key={item.title}
                  className={index === 0 ? "sm:col-span-2" : undefined}
                >
                  <div className="spotlight-card surface-inset scroll-reveal p-4">
                    <p className="text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </PageSection>

            <PageSection
              eyebrow={about.principlesSection.eyebrow}
              title={about.principlesSection.title}
              description={about.principlesSection.description}
              contentClassName="grid gap-4 sm:grid-cols-2"
            >
              {about.principles.map((item, index) => (
                <div
                  key={item}
                  className={index === 0 ? "sm:col-span-2" : undefined}
                >
                  <div className="spotlight-card surface-inset scroll-reveal p-4 text-sm leading-6 text-muted-foreground">
                    {item}
                  </div>
                </div>
              ))}
            </PageSection>
          </div>

          <div className="grid gap-4">
            <PageAside
              eyebrow={about.aside.eyebrow}
              title={about.aside.title}
              description={about.aside.description}
            >
              <div className="space-y-3">
                {about.aside.items.map((item) => (
                  <div
                    key={item.title}
                    className="spotlight-card surface-inset px-4 py-3"
                  >
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </PageAside>
          </div>
        </div>
      </Container>
    </section>
  );
}