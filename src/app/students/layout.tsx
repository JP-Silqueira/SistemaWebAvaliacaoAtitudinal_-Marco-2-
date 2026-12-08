import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Estudantes",
};

export default function StudentsLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-section px-page-x py-page-y">
      <header className="space-y-2 border-b border-border pb-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          EduAtitude · Acompanhamento Formativo
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
          Estudantes
        </h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Consulta formativa de estudantes acompanhados na Educação Básica, sem
          rankings ou classificações comparativas.
        </p>
      </header>

      {children}
    </main>
  );
}
