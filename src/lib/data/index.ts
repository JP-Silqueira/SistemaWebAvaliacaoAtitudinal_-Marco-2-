import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database.types";
import type {
  EducationSegment,
  SchoolClass,
  Student,
  StudentStatus,
} from "@/types/domain";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isStudentStatus(value: string): value is StudentStatus {
  return value === "active" || value === "inactive" || value === "transferred";
}

function isEducationSegment(value: string): value is EducationSegment {
  return (
    value === "fundamental_1" ||
    value === "fundamental_2" ||
    value === "high_school"
  );
}

function mapStudentRow(row: Tables<"students">): Student {
  if (!isStudentStatus(row.status)) {
    throw new Error(`Status de estudante inválido no banco: ${row.status}`);
  }

  return {
    id: row.id,
    schoolClassId: row.school_class_id,
    name: row.name,
    registration: row.registration,
    status: row.status,
    attendanceRate: Number(row.attendance_rate),
    missingAssignments: row.missing_assignments,
    guardianName: row.guardian_name,
    guardianEmail: row.guardian_email,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapSchoolClassRow(row: Tables<"school_classes">): SchoolClass {
  if (!isEducationSegment(row.segment)) {
    throw new Error(`Segmento de turma inválido no banco: ${row.segment}`);
  }

  return {
    id: row.id,
    name: row.name,
    segment: row.segment,
    grade: row.grade,
    schoolYear: row.school_year,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/**
 * Consulta todos os estudantes ordenados alfabeticamente pelo nome no PostgreSQL/Supabase.
 */
export async function listStudents(): Promise<Student[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Falha ao listar estudantes: ${error.message}`);
  }

  return (data ?? []).map(mapStudentRow);
}

const fetchStudentById = cache(async (id: string): Promise<Student | null> => {
  if (!UUID_REGEX.test(id)) {
    return null;
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("students")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Falha ao buscar estudante: ${error.message}`);
  }

  return data ? mapStudentRow(data) : null;
});

/**
 * Consulta um único estudante pelo UUID no PostgreSQL/Supabase.
 * Retorna `null` quando o identificador não é UUID válido ou o registro não existe.
 */
export async function getStudent(id: string): Promise<Student | null> {
  return fetchStudentById(id);
}

/**
 * Consulta uma turma pelo UUID para enriquecer a tela de detalhes do estudante.
 */
export async function getSchoolClass(id: string): Promise<SchoolClass | null> {
  if (!UUID_REGEX.test(id)) {
    return null;
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("school_classes")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Falha ao buscar turma: ${error.message}`);
  }

  return data ? mapSchoolClassRow(data) : null;
}
