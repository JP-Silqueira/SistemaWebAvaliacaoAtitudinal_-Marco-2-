export default function StudentsLoading() {
  return (
    <section
      role="status"
      aria-live="polite"
      aria-label="Carregando estudantes"
      className="flex flex-col gap-4"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="h-5 w-40 animate-pulse rounded-control bg-surface-muted" />
        <div className="hidden h-4 w-64 animate-pulse rounded-control bg-surface-muted sm:block" />
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <li
            key={index}
            className="flex flex-col justify-between gap-4 rounded-card border border-border bg-surface p-card shadow-card"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="h-5 w-40 animate-pulse rounded-control bg-surface-muted" />
              <div className="h-6 w-20 animate-pulse rounded-pill bg-surface-muted" />
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3">
              <div className="space-y-2">
                <div className="h-3 w-16 animate-pulse rounded-control bg-surface-muted" />
                <div className="h-4 w-28 animate-pulse rounded-control bg-surface-muted" />
              </div>
              <div className="h-8 w-8 animate-pulse rounded-control bg-surface-muted" />
            </div>
          </li>
        ))}
      </ul>

      <span className="sr-only">Carregando lista de estudantes...</span>
    </section>
  );
}
