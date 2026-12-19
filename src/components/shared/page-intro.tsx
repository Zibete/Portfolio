import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface PageIntroProps extends HTMLAttributes<HTMLElement> {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageIntro({
  eyebrow,
  title,
  description,
  className,
  children,
  ...props
}: PageIntroProps) {
  return (
    <header
      className={cn("min-w-0 space-y-4", className)}
      {...props}
    >
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-signal">
        {eyebrow}
      </p>
      <div className="space-y-3">
        <h1 className="max-w-4xl text-pretty [overflow-wrap:anywhere] text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground [font-family:var(--font-display)]">
          {title}
        </h1>
        <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
          {description}
        </p>
      </div>
      {children ? <div className="flex flex-wrap gap-2">{children}</div> : null}
    </header>
  );
}
