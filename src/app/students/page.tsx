import { StudentCard } from "@/components/students/student-card";
import { listStudents } from "@/lib/data";

export default async function StudentsPage() {
  const students = await listStudents();

  if (students.length === 0) {
    return (
      <section
        role="status"
        aria-live="polite"
        className="rounded-card border border-border bg-surface p-card text-center shadow-card"
      >
        <h2 className="text-base font-semibold text-fg">
          Nenhum estudante cadastrado
        </h2>
        <p className="mt-1 text-sm text-fg-muted">
          Quando houver registros na base de dados, eles aparecerão listados
          aqui.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-label="Lista de estudantes cadastrados"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-fg-muted">
        <p>
          Exibindo <strong className="font-semibold text-fg">{students.length}</strong>{" "}
          {students.length === 1 ? "estudante" : "estudantes"}
        </p>
        <p className="text-xs text-fg-subtle">
          Selecione um estudante para visualizar os detalhes completos.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {students.map((student) => (
          <li key={student.id} className="min-w-0">
            <StudentCard student={student} />
          </li>
        ))}
      </ul>
    </section>
  );
}
