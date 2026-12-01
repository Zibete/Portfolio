import { migrarSapImpact } from "@/content/site/migrar-sap-impact";

export function MigrarSapResults() {
  const { observed, estimated } = migrarSapImpact;
  return (
    <figure className="scroll-reveal not-prose space-y-3 rounded-xl border border-border/70 bg-background/65 p-4 sm:p-5">
      <figcaption className="text-sm font-semibold text-foreground">Alcance y eficiencia · dos evidencias distintas</figcaption>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="min-w-0 rounded-lg border border-border/70 bg-card/70 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Alcance observado</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-foreground">{observed.share}</p>
          <p className="text-xs leading-5 text-muted-foreground">{observed.shareDescription}</p>
          <div role="meter" aria-label="Participación en volumen mensual" aria-valuemin={0} aria-valuemax={100} aria-valuenow={observed.shareValue} className="my-3 h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-signal" style={{ width: `${observed.shareValue}%` }} />
          </div>
          <p className="text-sm font-medium text-foreground">{observed.invoices} de {observed.totalInvoices} documentos · {observed.suppliers} proveedores</p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">Corte mensual histórico, mes y año no publicados. {observed.boundary}</p>
        </div>
        <div className="min-w-0 rounded-lg border border-border/70 bg-card/70 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Tiempo estimado</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-foreground">{estimated.reduction}</p>
          <p className="text-xs leading-5 text-muted-foreground">Menos tiempo por comprobante comparable</p>
          <div className="mt-3 space-y-2">
            {[["Antes", estimated.before, 100], ["Después", estimated.after, 14]].map(([label, value, percent]) => (
              <div key={label}>
                <div className="flex justify-between gap-2 text-xs text-muted-foreground"><span>{label}</span><span>{value}</span></div>
                <div aria-hidden="true" className="mt-1 h-2 rounded-full bg-muted"><div className="h-full rounded-full bg-primary/65" style={{ width: `${percent}%` }} /></div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">{estimated.boundary}</p>
        </div>
      </div>
      <a href="/evidence/projects/migrar-sap-data.csv" download className="inline-flex min-h-10 items-center text-sm font-medium text-primary underline underline-offset-4">Descargar datos y referencias (CSV)</a>
    </figure>
  );
}
