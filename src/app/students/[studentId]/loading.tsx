export default function StudentDetailLoading() {
  return (
    <section
      role="status"
      aria-live="polite"
      aria-label="Carregando detalhes do estudante"
      className="flex flex-col gap-6 rounded-card border border-border bg-surface p-card shadow-card sm:p-6"
    >
      <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <div className="h-4 w-32 animate-pulse rounded-control bg-surface-muted" />
          <div className="h-7 w-64 animate-pulse rounded-control bg-surface-muted" />
        </div>
        <div className="h-6 w-24 animate-pulse rounded-pill bg-surface-muted" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, index) => (
          <div
            key={index}
            className="space-y-2 rounded-control border border-border bg-bg p-4"
          >
            <div className="h-3 w-24 animate-pulse rounded-control bg-surface-muted" />
            <div className="h-4 w-40 animate-pulse rounded-control bg-surface-muted" />
          </div>
        ))}
      </div>

      <span className="sr-only">Carregando dados do estudante...</span>
    </section>
  );
}
