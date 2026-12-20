import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Maximize2 } from "lucide-react";

const descriptions: Record<string, string> = {
  "finance-toolkit": "Interfaz de facturación con tabla operativa y controles ampliados.",
  reportbridge: "Selección de reportes y panel de filtros y exportación Excel o CSV.",
  "fiscal-data-lookup": "Panel de consultas fiscales por lote y seguimiento del procesamiento.",
  "mail-merge-zb": "Hoja de cálculo y panel lateral con etapas de configuración, validación, prueba y envío.",
  "migrar-sap-portfolio": "Grilla de facturas y formulario de validación individual.",
  zibe: "Pantallas de inicio de sesión, perfiles y mensajería en dispositivos Android.",
  "viaje-rentable-ar": "Interfaz del asistente Android y ejemplo de recomendación de rentabilidad.",
};

type Showcase = { src: string; alt: string };

// Local assets are optional during editorial review; never render a broken image.
export function getProjectShowcase(slug: string): Showcase | null {
  if (!Object.hasOwn(descriptions, slug)) return null;
  const relative = `images/projects/showcases/${slug}.webp`;
  if (!existsSync(path.join(process.cwd(), "public", relative))) return null;
  return { src: `/${relative}`, alt: `Vista ilustrativa con datos de demostración. ${descriptions[slug]}` };
}

export function ProjectShowcase({ showcase, title, sizes = "(min-width: 1152px) 486px, (min-width: 1024px) calc(50vw - 92px), (min-width: 640px) calc(100vw - 100px), calc(100vw - 92px)" }: {
  showcase: Showcase;
  title: string;
  sizes?: string;
}) {
  return (
    <figure className="min-w-0 space-y-2">
      <a
        href={showcase.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ampliar imagen de ${title} (abre en otra pestaña)`}
        className="group block overflow-hidden rounded-xl border border-border bg-[#080f1b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <Image
          src={showcase.src}
          alt={showcase.alt}
          width={1600}
          height={900}
          sizes={sizes}
          loading="lazy"
          className="block h-auto w-full object-contain"
        />
      </a>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs leading-5 text-muted-foreground">
        <span>Vista ilustrativa · Datos de demostración</span>
        <span className="inline-flex items-center gap-1 text-primary"><Maximize2 aria-hidden="true" className="size-3.5" /> Ampliar imagen</span>
      </figcaption>
    </figure>
  );
}
