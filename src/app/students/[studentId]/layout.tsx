import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export default function StudentDetailLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Navegação de detalhes do estudante">
        <Link
          href="/students"
          className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span>Voltar para a listagem</span>
        </Link>
      </nav>

      {children}
    </div>
  );
}
