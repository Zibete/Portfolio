import { ArrowDown, ArrowRight, Database, FileCheck, Layers, Workflow } from "lucide-react";

const flows = {
  "migrar-sap-portfolio": {
    caption: "Flujo histórico reconstruido del código público; las integraciones corporativas requieren su entorno.",
    lanes: [
      { title: "Entradas", items: ["PDF · Outlook / Python", "Datos de referencia · portal o cubo"] },
      { title: "Cruce en Excel", items: ["Extracción con Power Query y parsers", "VBA · tabla operativa y coincidencias"] },
      { title: "Usos de la tabla", items: ["Validación por fila", "Reporte de pendientes", "Verificación en SAP FI"] },
    ],
  },
  "finance-toolkit": {
    caption: "Esquema conceptual de una solución interna en evolución.",
    lanes: [
      { title: "Interfaz y fuentes", items: ["Excel / VBA", "Archivos · fuentes empresariales"] },
      { title: "Procesamiento", items: ["Ejecución aislada · Python", "Integraciones · reglas · contratos"] },
      { title: "Resultados", items: ["Salidas configurables", "Revisión humana y diagnóstico"] },
    ],
  },
  reportbridge: {
    caption: "Arquitectura conceptual; no representa una extracción real.",
    lanes: [
      { title: "Fuentes", items: ["BI · consultas de lectura", "ERP · datos paginados"] },
      { title: "Extracción y control", items: ["Originales · integridad", "Historial · cancelación · reanudación"] },
      { title: "Resultados", items: ["Consolidación y verificación", "Exportación CSV / XLSX"] },
    ],
  },
  "fiscal-data-lookup": {
    caption: "Flujo funcional ilustrativo; no ejecuta consultas.",
    lanes: [
      { title: "Entrada", items: ["Identificadores fiscales", "Selección de fuentes"] },
      { title: "Consulta", items: ["Validación · progreso", "Pausa · reanudación"] },
      { title: "Resultados", items: ["Estados por consulta", "Exportación CSV / TSV"] },
    ],
  },
  "mail-merge-zb": {
    caption: "Flujo documentado en el repositorio público; no realiza envíos.",
    lanes: [
      { title: "Configuración", items: ["Google Sheets · plantillas", "Destinatarios y adjuntos"] },
      { title: "Control", items: ["Validación previa", "Revisión y confirmación"] },
      { title: "Resultados", items: ["Envío controlado", "Estado y detalle por fila"] },
    ],
  },
} as const;

const laneIcons = [Database, Workflow, FileCheck];

export function hasSolutionFlow(slug: string): slug is keyof typeof flows {
  return Object.hasOwn(flows, slug);
}

export function SolutionFlow({ slug, compact = false }: { slug: string; compact?: boolean }) {
  if (!hasSolutionFlow(slug)) return null;
  const flow = flows[slug];

  return (
    <figure className="solution-flow scroll-reveal not-prose flex min-w-0 flex-col rounded-xl border border-border/70 bg-background/65 p-3 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
        <Layers aria-hidden="true" className="size-4 shrink-0 text-signal" /> Flujo de la solución
      </div>
      <ol className={compact ? "flex flex-col gap-1.5" : "solution-flow-lanes flex flex-1 flex-col gap-2"}>
        {flow.lanes.map((lane, index) => {
          const Icon = laneIcons[index];
          const isLast = index === flow.lanes.length - 1;
          return (
            <li key={lane.title} className={compact ? "flex min-w-0 flex-col items-stretch gap-1.5" : "solution-flow-lane relative flex min-w-0 flex-col items-stretch gap-2"}>
              <div className={`min-w-0 flex-1 rounded-lg border p-3 ${index === 1 ? "border-signal/30 bg-signal/5" : "border-border/70 bg-card/70"}`}>
                <div className="solution-flow-heading mb-2 flex min-w-0 items-start gap-2 text-xs font-semibold leading-5 text-foreground">
                  <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-signal" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{lane.title}</span>
                </div>
                <ul className="space-y-1.5">
                  {lane.items.map((item) => (
                    <li key={item} className="rounded-md bg-background/70 px-2 py-1.5 text-xs leading-5 text-muted-foreground [overflow-wrap:anywhere]">{item}</li>
                  ))}
                </ul>
              </div>
              {!isLast ? <span aria-hidden="true" className="solution-flow-arrow flex shrink-0 justify-center text-signal">
                <ArrowDown className={compact ? "size-4" : "solution-flow-down size-4"} />
                {!compact ? <ArrowRight className="solution-flow-right hidden size-4" /> : null}
              </span> : null}
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-3 text-xs leading-5 text-muted-foreground">{flow.caption}</figcaption>
    </figure>
  );
}
