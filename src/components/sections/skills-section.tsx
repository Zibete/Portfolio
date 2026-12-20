import { Container } from "@/components/shared/container";
import { TagChip } from "@/components/shared/tag-chip";
import { profileContent } from "@/content/site/profile-content";

export function SkillsSection() {
  const { skills } = profileContent;

  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="landing-band landing-band-alternate">
      <Container>
        <p className="section-kicker">{skills.eyebrow}</p>
        <h2 id="skills-title" className="section-heading mt-3">{skills.title}</h2>
        <p className="section-lead">{skills.description}</p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">{skills.groupsSection.description}</p>
        <div className="reveal-group mt-8 grid gap-4 md:grid-cols-2">
          {skills.groups.map((group) => (
            <article key={group.title} className={`spotlight-card surface-panel scroll-reveal min-w-0 p-5 sm:p-6 ${group.fullWidth ? "md:col-span-2" : ""}`}>
              <h3 className="text-xl font-semibold leading-tight text-foreground [font-family:var(--font-display)]">{group.title}</h3>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{group.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => <TagChip key={item} label={item} />)}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
