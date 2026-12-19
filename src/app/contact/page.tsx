import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Container } from "@/components/shared/container";
import { PageAside } from "@/components/shared/page-aside";
import { PageIntro } from "@/components/shared/page-intro";
import { PageSection } from "@/components/shared/page-section";
import { Button } from "@/components/ui/button";
import { profileContent } from "@/content/site/profile-content";
import { createPageMetadata } from "@/lib/site";
import { siteConfig } from "@/content/site/site-config";

const contactIcons = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
} as const;

const contactActionIcons = {
  projects: ArrowRight,
  email: Mail,
  github: Github,
} as const;

export const metadata = createPageMetadata({
  title: profileContent.contact.eyebrow,
  description: profileContent.contact.description,
  pathname: "/contact",
});

export default function ContactPage() {
  const { contact } = profileContent;

  return (
    <section className="pt-8 pb-10 sm:pt-10 sm:pb-14">
      <Container className="space-y-6">
        <PageIntro
          eyebrow={contact.eyebrow}
          title={contact.title}
          description={contact.description}
        >
          <Button asChild>
            <a href={siteConfig.assets.cvFilePath} download>
              {contact.downloadCtaLabel}
              <Download />
            </a>
          </Button>
        </PageIntro>

        <PageSection
          eyebrow={contact.summarySection.eyebrow}
          title={contact.summarySection.title}
          description={contact.summarySection.description}
          contentClassName="grid gap-4 md:grid-cols-3"
        >
          {contact.summary.map((item) => (
            <div
              key={item.title}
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

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <PageSection
            eyebrow={contact.methodsSection.eyebrow}
            title={contact.methodsSection.title}
            description={contact.methodsSection.description}
            contentClassName="grid gap-4"
          >
            {contact.methods.map((method) => {
              const Icon = contactIcons[method.id];

              return (
                <div
                  key={method.label}
                >
                  <div className="interactive-card surface-inset flex min-w-0 flex-col gap-4 p-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <Icon className="size-5 shrink-0 text-signal" />
                        {method.label}
                      </div>
                      <p className="[overflow-wrap:anywhere] text-base font-medium text-foreground">
                        {method.value}
                      </p>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {method.description}
                      </p>
                    </div>

                    <Button
                      variant="outline"
                      asChild
                      className="w-full sm:w-auto"
                    >
                      <Link
                        href={method.href}
                        target={method.external ? "_blank" : undefined}
                        rel={method.external ? "noreferrer" : undefined}
                      >
                        {method.actionLabel}
                        <ArrowRight />
                      </Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </PageSection>

          <PageAside
            eyebrow={contact.aside.eyebrow}
            title={contact.aside.title}
            description={contact.aside.description}
            className="lg:sticky lg:top-24"
          >
            <div className="flex flex-col gap-2">
              {contact.aside.actions.map((action) => {
                const Icon = contactActionIcons[action.id];

                return (
                  <Button
                    key={action.id}
                    variant={action.variant}
                    asChild
                    className="w-full"
                  >
                    <Link
                      href={action.href}
                      target={action.external ? "_blank" : undefined}
                      rel={action.external ? "noreferrer" : undefined}
                    >
                      {action.label}
                      <Icon />
                    </Link>
                  </Button>
                );
              })}
            </div>
          </PageAside>
        </div>
      </Container>
    </section>
  );
}
