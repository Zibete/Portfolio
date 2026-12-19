import { FeaturedProject } from "@/components/sections/featured-project";
import { HomeHero } from "@/components/sections/home-hero";
import { EngineeringTrace } from "@/components/sections/engineering-trace";
import { ComplementaryEvidence } from "@/components/sections/complementary-evidence";
import { AutomationProjects } from "@/components/sections/automation-projects";
import { ProfileExperience } from "@/components/sections/profile-experience";
import { SkillsSection } from "@/components/sections/skills-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/content/site/site-config";
import { profileContent } from "@/content/site/profile-content";
import { getExperienceEntries, getPublishedProjectEntries } from "@/lib/mdx";

export default async function Home() {
  const [entries, experience] = await Promise.all([
    getPublishedProjectEntries(),
    getExperienceEntries(),
  ]);
  const featuredProject = entries.find((entry) => entry.frontmatter.featured);

  return (
    <div className="landing">
      <HomeHero />
      <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="landing-band landing-band-alternate">
        <Container className="mb-4 sm:mb-6">
          <h2 id="projects-title" className="section-heading">Proyectos</h2>
          <p className="section-lead">Casos de automatización, integración de sistemas y desarrollo de software, con evidencia y límites explícitos.</p>
        </Container>
        {featuredProject ? <FeaturedProject project={featuredProject} /> : null}
        <AutomationProjects entries={entries} />
        <ComplementaryEvidence content={siteConfig.projectEvidence} />
      </section>
      <ProfileExperience entries={experience.filter((entry) => entry.frontmatter.published !== false)} />
      <SkillsSection />
      <div className="landing-band landing-band-trace">
        <EngineeringTrace content={siteConfig.engineeringTrace} introNote={profileContent.about.principlesSection.description} />
      </div>
      <ContactSection />
    </div>
  );
}
