import Link from "next/link";
import type { Student } from "@/types/domain";
import {
  STUDENT_STATUS_LABELS,
  STUDENT_STATUS_STYLES,
} from "@/lib/domain/student-status";
import { cn } from "@/lib/utils/cn";

export type StudentCardProps = {
  student: Student;
};

export function StudentCard({ student }: StudentCardProps) {
  const statusLabel = STUDENT_STATUS_LABELS[student.status];
  const statusStyle = STUDENT_STATUS_STYLES[student.status];

  return (
    <article
      aria-label={`Estudante ${student.name}`}
      className="h-full"
    >
      <Link
        href={`/students/${student.id}`}
        className={cn(
          "group flex h-full flex-col justify-between gap-4 rounded-card border border-border bg-surface p-card shadow-card transition-all",
          "hover:border-primary hover:bg-surface-hover hover:shadow-card-hover",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="min-w-0 break-words text-base font-semibold text-fg transition-colors group-hover:text-primary">
            {student.name}
          </h2>

          <span
            aria-label={`Estado da matrícula: ${statusLabel}`}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-pill px-2.5 py-1 text-xs font-medium",
              statusStyle.badge
            )}
          >
            <span
              aria-hidden="true"
              className={cn("h-1.5 w-1.5 rounded-pill", statusStyle.dot)}
            />
            {statusLabel}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
          <div className="min-w-0">
            <span className="block text-xs font-medium text-fg-subtle">
              Matrícula
            </span>
            <span className="mt-0.5 block truncate font-mono text-sm font-medium text-fg-muted">
              {student.registration}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-surface-muted text-fg-muted transition-colors group-hover:bg-primary-soft group-hover:text-primary-soft-fg"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </span>
        </div>
      </Link>
    </article>
  );
}
