"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function StudentsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Erro na rota de estudantes:", error);
  }, [error]);

  return (
    <section
      role="alert"
      className="flex flex-col items-start gap-4 rounded-card border border-danger-border bg-danger-soft p-card text-danger-soft-fg shadow-card"
    >
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">
          Não foi possível carregar os dados dos estudantes
        </h2>
        <p className="text-sm">
          Ocorreu uma falha ao consultar o banco de dados. Verifique se o
          serviço Supabase está ativo e tente novamente.
        </p>
        {error.message ? (
          <p className="pt-1 font-mono text-xs opacity-80">{error.message}</p>
        ) : null}
      </div>

      <Button variant="danger" size="md" onClick={() => reset()}>
        Tentar novamente
      </Button>
    </section>
  );
}
