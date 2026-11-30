import { ArrowDown, ArrowRight } from "lucide-react";

const flows = {
  "migrar-sap-portfolio": {
    caption: "Flujo histórico reconstruido del código público.",
    steps: [
      ["Entradas", "PDF y datos de referencia"],
      ["Procesamiento", "Power Query · Python · VBA"],
      ["Control", "Cruce en Excel · reglas y tolerancias"],
      ["Salidas", "Estados · reporte · consulta SAP FI"],
    ],
  },
  "finance-toolkit": {
    caption: "Esquema conceptual de una solución interna en evolución.",
    steps: [
      ["Interfaz", "Excel / VBA"],
      ["Ejecución", "Runtime aislado · Python"],
      ["Integraciones", "Fuentes empresariales · reglas"],
      ["Resultado", "Salidas revisables en Excel"],
    ],
  },
  reportbridge: {
    caption: "Arquitectura conceptual; no representa una extracción real.",
    steps: [
      ["Fuentes", "BI y ERP · lectura"],
      ["Extracción", "Consultas · originales"],
      ["Control", "Integridad · historial · reanudación"],
      ["Salida", "CSV / XLSX verificados"],
    ],
  },
  "consulta-colppy": {
    caption: "Flujo funcional ilustrativo; no ejecuta consultas.",
    steps: [
      ["Entrada", "CUIT y fuentes seleccionadas"],
      ["Consulta", "Validación · progreso"],
      ["Control", "Pausa · reanudación"],
      ["Salida", "Resultados · CSV / TSV"],
    ],
  },
  "mail-merge-zb": {
    caption: "Flujo documentado en el repositorio público.",
    steps: [
      ["Configurar", "Sheets · plantilla"],
      ["Validar", "Filas · destinatarios · adjuntos"],
      ["Confirmar", "Revisión previa al envío"],
      ["Resultado", "Estado y detalle por fila"],
    ],
  },
} as const;

export function hasSolutionFlow(slug: string): slug is keyof typeof flows {
  return Object.hasOwn(flows, slug);
}

export function SolutionFlow({ slug, compact = false }: { slug: string; compact?: boolean }) {
  if (!hasSolutionFlow(slug)) return null;
  const flow = flows[slug];

  return (
    <figure className="not-prose min-w-0 rounded-xl border border-border/70 bg-background/65 p-4">
      <div className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">Flujo de la solución</div>
      <ol className={compact ? "grid grid-cols-1 gap-2" : "grid gap-2 sm:grid-cols-2 xl:grid-cols-4"}>
        {flow.steps.map(([title, description], index) => (
          <li key={title} className={compact ? "flex min-w-0 items-center gap-2" : "min-w-0"}>
            <div className="flex min-w-0 flex-1 flex-col gap-1 rounded-lg border border-border/70 bg-card/70 px-3 py-2">
              <span className="text-xs font-semibold text-signal">{String(index + 1).padStart(2, "0")} · {title}</span>
              <span className="break-words text-sm leading-5 text-foreground">{description}</span>
            </div>
            {compact && index < flow.steps.length - 1 ? <ArrowDown aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" /> : null}
          </li>
        ))}
      </ol>
      {!compact ? <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground"><ArrowRight aria-hidden="true" className="size-4 shrink-0" />{flow.caption}</div> : <figcaption className="mt-3 text-xs leading-5 text-muted-foreground">{flow.caption}</figcaption>}
    </figure>
  );
}
