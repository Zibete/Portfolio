import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
  description:
    "La ruta solicitada no existe o ya no está disponible dentro del portfolio.",
};

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="max-w-3xl">
        <div className="spotlight-card surface-panel p-6 sm:p-10">
          <div className="relative space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-signal">
                Error 404
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-foreground [font-family:var(--font-display)] sm:text-4xl">
                Esta página no forma parte del portfolio.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                La ruta que intentaste abrir no está publicada o ya no existe.
                Podés volver al inicio o revisar los proyectos vigentes.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/">
                  <ArrowLeft />
                  Volver al inicio
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/#projects">
                  Ver proyectos
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
