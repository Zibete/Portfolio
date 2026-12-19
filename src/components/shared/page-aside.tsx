import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface PageAsideProps extends HTMLAttributes<HTMLElement> {
  eyebrow: string;
  title?: string;
  description?: string;
}

export function PageAside({
  eyebrow,
  title,
  description,
  className,
  children,
  ...props
}: PageAsideProps) {
  return (
    <aside className={cn("min-w-0", className)} {...props}>
      <div className="spotlight-card surface-panel p-5">
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal">
            {eyebrow}
          </p>
          {title ? (
            <h2 className="text-xl font-semibold tracking-tight text-foreground [font-family:var(--font-display)]">
              {title}
            </h2>
          ) : null}
          {description ? (
            <p className="text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        {children ? <div className="mt-5">{children}</div> : null}
      </div>
    </aside>
  );
}
