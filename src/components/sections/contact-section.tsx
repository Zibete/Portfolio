import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Container } from "@/components/shared/container";
import { profileContent } from "@/content/site/profile-content";

const contactIcons = { email: Mail, linkedin: Linkedin, github: Github } as const;

export function ContactSection() {
  const { contact } = profileContent;

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="closing-surface landing-band">
      <Container className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
        <div className="space-y-5">
          <p className="section-kicker">{contact.eyebrow}</p>
          <h2 id="contact-title" className="text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-foreground [font-family:var(--font-display)]">
            {contact.title}
          </h2>
          <p className="max-w-xl text-lg leading-7 text-muted-foreground">{contact.description}</p>
        </div>
        <div className="min-w-0 divide-y divide-border border-y border-border">
          {contact.methods.map((method) => {
            const Icon = contactIcons[method.id];
            const DirectionIcon = method.external ? ArrowUpRight : ArrowRight;
            return (
              <a key={method.id} href={method.href} target={method.external ? "_blank" : undefined} rel={method.external ? "noopener noreferrer" : undefined} className="flex min-h-16 items-center gap-4 py-4 text-foreground transition-colors hover:text-signal focus-visible:text-signal motion-reduce:transition-none">
                <Icon aria-hidden="true" className="size-6 shrink-0 text-signal" />
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-semibold">{method.label}</span>
                  <span className="mt-1 block text-sm text-muted-foreground [overflow-wrap:anywhere]">{method.value}</span>
                </span>
                <DirectionIcon aria-hidden="true" className="size-5 shrink-0 text-signal" />
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
