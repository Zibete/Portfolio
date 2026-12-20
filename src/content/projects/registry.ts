import type { ComponentType } from "react";

type ProjectModule = {
  default: ComponentType;
};

const projectRegistry = {
  "fiscal-data-lookup": () => import("./fiscal-data-lookup.mdx"),
  "mail-merge-zb": () => import("./mail-merge-zb.mdx"),
  "finance-toolkit": () => import("./finance-toolkit.mdx"),
  "migrar-sap-portfolio": () => import("./migrar-sap-portfolio.mdx"),
  reportbridge: () => import("./reportbridge.mdx"),
  "viaje-rentable-ar": () => import("./viaje-rentable-ar.mdx"),
  zibe: () => import("./zibe.mdx"),
} as const;

export function hasProjectMdxModule(
  slug: string,
): slug is keyof typeof projectRegistry {
  return Object.hasOwn(projectRegistry, slug);
}

export async function getProjectMdxModule(
  slug: string,
): Promise<ProjectModule | null> {
  if (!hasProjectMdxModule(slug)) {
    return null;
  }

  return projectRegistry[slug]();
}
