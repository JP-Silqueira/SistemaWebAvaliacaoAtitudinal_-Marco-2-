import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSchoolClass, getStudent } from "@/lib/data";
import {
  EDUCATION_SEGMENT_LABELS,
  STUDENT_STATUS_LABELS,
  STUDENT_STATUS_STYLES,
} from "@/lib/domain/student-status";
import { cn } from "@/lib/utils/cn";

type StudentDetailPageProps = {
  params: Promise<{ studentId: string }>;
};

const DATE_TIME_FORMATTER = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});

function formatIsoDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }
  return DATE_TIME_FORMATTER.format(date);
}

export async function generateMetadata({
  params,
}: StudentDetailPageProps): Promise<Metadata> {
  const { studentId } = await params;

  try {
    const student = await getStudent(studentId);
    if (!student) {
      return { title: "Estudante não encontrado" };
    }
    return { title: student.name };
  } catch {
    return { title: "Detalhes do estudante" };
  }
}

export default async function StudentDetailPage({
  params,
}: StudentDetailPageProps) {
  const { studentId } = await params;
  const student = await getStudent(studentId);

  if (!student) {
    notFound();
  }

  const schoolClass = await getSchoolClass(student.schoolClassId);
  const statusLabel = STUDENT_STATUS_LABELS[student.status];
  const statusStyle = STUDENT_STATUS_STYLES[student.status];

  const classDisplay = schoolClass
    ? `${schoolClass.name} — ${EDUCATION_SEGMENT_LABELS[schoolClass.segment]} (${schoolClass.schoolYear})`
    : "Turma não identificada";

  return (
    <article
      aria-labelledby="student-detail-heading"
      className="flex flex-col gap-6 rounded-card border border-border bg-surface p-card shadow-card sm:p-6"
    >
      <header className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <p className="font-mono text-xs font-medium text-fg-subtle">
            Matrícula {student.registration}
          </p>
          <h2
            id="student-detail-heading"
            className="break-words text-xl font-bold tracking-tight text-fg sm:text-2xl"
          >
            {student.name}
          </h2>
        </div>

        <span
          aria-label={`Estado da matrícula: ${statusLabel}`}
          className={cn(
            "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-semibold",
            statusStyle.badge
          )}
        >
          <span
            aria-hidden="true"
            className={cn("h-2 w-2 rounded-pill", statusStyle.dot)}
          />
          {statusLabel}
        </span>
      </header>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-control border border-border bg-bg p-4">
          <dt className="text-xs font-medium text-fg-subtle">Nome completo</dt>
          <dd className="mt-1 break-words text-sm font-semibold text-fg">
            {student.name}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-bg p-4">
          <dt className="text-xs font-medium text-fg-subtle">Matrícula</dt>
          <dd className="mt-1 font-mono text-sm font-semibold text-fg">
            {student.registration}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-bg p-4">
          <dt className="text-xs font-medium text-fg-subtle">
            Estado da matrícula
          </dt>
          <dd className="mt-1 text-sm font-semibold text-fg">{statusLabel}</dd>
        </div>

        <div className="rounded-control border border-border bg-bg p-4 sm:col-span-2">
          <dt className="text-xs font-medium text-fg-subtle">Turma</dt>
          <dd className="mt-1 text-sm font-semibold text-fg">{classDisplay}</dd>
        </div>

        <div className="rounded-control border border-border bg-bg p-4">
          <dt className="text-xs font-medium text-fg-subtle">
            Frequência escolar
          </dt>
          <dd className="mt-1 text-sm font-semibold text-fg">
            {student.attendanceRate.toLocaleString("pt-BR", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 2,
            })}
            %
          </dd>
        </div>

        <div className="rounded-control border border-border bg-bg p-4">
          <dt className="text-xs font-medium text-fg-subtle">
            Atividades pendentes
          </dt>
          <dd className="mt-1 text-sm font-semibold text-fg">
            {student.missingAssignments}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-bg p-4">
          <dt className="text-xs font-medium text-fg-subtle">Responsável</dt>
          <dd className="mt-1 break-words text-sm font-semibold text-fg">
            {student.guardianName}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-bg p-4">
          <dt className="text-xs font-medium text-fg-subtle">
            E-mail do responsável
          </dt>
          <dd className="mt-1 break-all text-sm font-medium text-fg">
            {student.guardianEmail}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-bg p-4">
          <dt className="text-xs font-medium text-fg-subtle">
            Identificador do estudante
          </dt>
          <dd className="mt-1 break-all font-mono text-xs text-fg-muted">
            {student.id}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-bg p-4">
          <dt className="text-xs font-medium text-fg-subtle">
            Identificador da turma
          </dt>
          <dd className="mt-1 break-all font-mono text-xs text-fg-muted">
            {student.schoolClassId}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-bg p-4">
          <dt className="text-xs font-medium text-fg-subtle">Criado em</dt>
          <dd className="mt-1 text-sm text-fg-muted">
            {formatIsoDateTime(student.createdAt)}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-bg p-4">
          <dt className="text-xs font-medium text-fg-subtle">Atualizado em</dt>
          <dd className="mt-1 text-sm text-fg-muted">
            {formatIsoDateTime(student.updatedAt)}
          </dd>
        </div>
      </dl>
    </article>
  );
}
