import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface PageSectionProps extends HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title?: string;
  description?: string;
  contentClassName?: string;
}

export function PageSection({
  eyebrow,
  title,
  description,
  className,
  children,
  contentClassName,
  ...props
}: PageSectionProps) {
  return (
    <section className={cn("min-w-0", className)} {...props}>
      <div className="spotlight-card surface-panel min-w-0 p-5 sm:p-7">
        {eyebrow || title || description ? (
          <div className="space-y-3">
            {eyebrow ? (
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-signal">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2 className="text-2xl font-semibold leading-tight tracking-tight text-foreground [font-family:var(--font-display)] sm:text-3xl">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                {description}
              </p>
            ) : null}
          </div>
        ) : null}

        {children ? (
          <div
            className={cn(
              eyebrow || title || description ? "mt-5" : undefined,
              contentClassName,
            )}
          >
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
