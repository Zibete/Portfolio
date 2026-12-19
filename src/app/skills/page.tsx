import { Container } from "@/components/shared/container";
import { PageAside } from "@/components/shared/page-aside";
import { PageIntro } from "@/components/shared/page-intro";
import { PageSection } from "@/components/shared/page-section";
import { TagChip } from "@/components/shared/tag-chip";
import { profileContent } from "@/content/site/profile-content";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: profileContent.skills.eyebrow,
  description: profileContent.skills.description,
  pathname: "/skills",
});

export default function SkillsPage() {
  const { skills } = profileContent;

  return (
    <section className="pt-8 pb-10 sm:pt-10 sm:pb-14">
      <Container className="space-y-6">
        <PageIntro
          eyebrow={skills.eyebrow}
          title={skills.title}
          description={skills.description}
        />

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <PageSection
            eyebrow={skills.groupsSection.eyebrow}
            title={skills.groupsSection.title}
            description={skills.groupsSection.description}
            contentClassName="grid gap-4 md:grid-cols-2"
          >
            {skills.groups.map((group) => (
              <div
                key={group.title}
                className={group.fullWidth ? "md:col-span-2" : undefined}
              >
                <div className="spotlight-card surface-inset scroll-reveal p-5">
                  <p className="text-lg font-semibold leading-tight text-foreground [font-family:var(--font-display)]">
                    {group.title}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {group.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <TagChip key={item} label={item} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </PageSection>

          <PageAside
            eyebrow={skills.aside.eyebrow}
            title={skills.aside.title}
            description={skills.aside.description}
            className="lg:sticky lg:top-24"
          >
            <div className="space-y-3">
              {skills.aside.items.map((item) => (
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
      </Container>
    </section>
  );
}
