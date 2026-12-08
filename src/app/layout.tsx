import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import {
  THEME_STORAGE_KEY,
  ThemeProvider,
} from "@/lib/theme/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "EduAtitude — Sistema de Avaliação Atitudinal",
    template: "%s | EduAtitude",
  },
  description:
    "Sistema Web para Avaliação Atitudinal e Socioemocional na Educação Básica (BNCC, Kindbegrip/CASEL, MTSS e LGPD).",
};

const ANTI_FOUC_SCRIPT = `
(function() {
  try {
    var stored = window.localStorage.getItem("${THEME_STORAGE_KEY}");
    var theme = (stored === "light" || stored === "dark")
      ? stored
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className="h-full antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: ANTI_FOUC_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-bg text-fg">
        <ThemeProvider>
          <header className="sticky top-0 z-10 border-b border-border bg-surface/95 backdrop-blur">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-page-x py-3">
              <div className="min-w-0">
                <Link
                  href="/students"
                  className="inline-flex items-center gap-2 rounded-control text-base font-bold tracking-tight text-fg transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-lg"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control bg-primary text-xs font-bold text-primary-fg"
                  >
                    EA
                  </span>
                  <span className="truncate">EduAtitude</span>
                </Link>
                <p className="hidden text-xs text-fg-muted sm:block">
                  Sistema de Avaliação Atitudinal e Socioemocional
                </p>
              </div>

              <nav
                aria-label="Navegação principal"
                className="flex items-center gap-2 sm:gap-3"
              >
                <Link
                  href="/students"
                  className="rounded-control px-2.5 py-1.5 text-sm font-medium text-fg-muted transition-colors hover:bg-surface-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Estudantes
                </Link>
                <ThemeToggle />
              </nav>
            </div>
          </header>

          <div className="flex flex-1 flex-col">{children}</div>

          <footer className="border-t border-border bg-surface">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-page-x py-4 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
              <p>EduAtitude — Marco 2 (Somente leitura · Dados fictícios)</p>
              <p>BNCC · Kindbegrip / CASEL · MTSS · LGPD</p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
