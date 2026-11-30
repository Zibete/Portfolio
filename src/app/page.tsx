import { FeaturedProject } from "@/components/sections/featured-project";
import { HomeHero } from "@/components/sections/home-hero";
import { EngineeringTrace } from "@/components/sections/engineering-trace";
import { ComplementaryEvidence } from "@/components/sections/complementary-evidence";
import { AutomationProjects } from "@/components/sections/automation-projects";
import { siteConfig } from "@/content/site/site-config";
import { getPublishedProjectEntries } from "@/lib/mdx";

export default async function Home() {
  const entries = await getPublishedProjectEntries();
  const featuredProject = entries.find((entry) => entry.frontmatter.featured);

  return (
    <div className="relative">
      <HomeHero />
      {featuredProject ? <FeaturedProject project={featuredProject} /> : null}
      <AutomationProjects entries={entries} />
      <EngineeringTrace content={siteConfig.engineeringTrace} />
      <ComplementaryEvidence content={siteConfig.projectEvidence} />
    </div>
  );
}
