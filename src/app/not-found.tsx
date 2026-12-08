import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-6 px-page-x py-16 text-center">
      <div className="inline-flex items-center rounded-pill border border-border bg-surface-muted px-3 py-1 font-mono text-xs font-semibold text-fg-muted">
        Erro 404
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
          Recurso não encontrado
        </h1>
        <p className="max-w-md text-sm text-fg-muted sm:text-base">
          A página ou o registro de estudante solicitado não existe ou foi
          removido.
        </p>
      </div>

      <Link
        href="/students"
        className={cn(buttonVariants({ variant: "primary", size: "md" }))}
      >
        Voltar para a listagem de estudantes
      </Link>
    </main>
  );
}
