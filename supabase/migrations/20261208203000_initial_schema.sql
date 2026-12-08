-- ============================================================================
-- EduAtitude — Sistema Web de Avaliacao Atitudinal (Marco 2 — Capitulo 8)
-- Migration inicial do esquema PostgreSQL / Supabase
--
-- Escopo do Marco 2 (conforme especificacao):
--   - Extensao pgcrypto habilitada explicitamente para gen_random_uuid()
--   - Tabela school_classes (ja modelada como FK de students no Marco 1)
--   - Tabela students com todos os campos do DER, registration UNIQUE,
--     CHECK de comprimento em name e CHECK em status
--   - Sem teachers, sem evaluations e EXPLICITAMENTE SEM RLS neste marco
--     (leitura publica didatica com dados ficticios; RLS sera configurado no Cap. 11)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- Funcao utilitaria de trigger para atualizacao automatica de updated_at
-- ----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 1. school_classes (Turmas escolares — FK estrutural de students)
-- ----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.school_classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL
    CONSTRAINT chk_school_classes_name_length
    CHECK (char_length(trim(name)) BETWEEN 2 AND 80),
  segment TEXT NOT NULL
    CONSTRAINT chk_school_classes_segment
    CHECK (segment IN ('fundamental_1', 'fundamental_2', 'high_school')),
  grade TEXT NOT NULL,
  school_year INTEGER NOT NULL
    CONSTRAINT chk_school_classes_year
    CHECK (school_year BETWEEN 2000 AND 2100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.school_classes IS 'Turmas escolares que organizam os estudantes por segmento e ano letivo.';

-- ----------------------------------------------------------------------------
-- 2. students (Entidade central — Estudantes)
-- ----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_class_id UUID NOT NULL
    CONSTRAINT fk_students_school_class
    REFERENCES public.school_classes (id)
    ON DELETE RESTRICT,
  name TEXT NOT NULL
    CONSTRAINT chk_students_name_length
    CHECK (char_length(trim(name)) BETWEEN 2 AND 120),
  registration TEXT NOT NULL
    CONSTRAINT uq_students_registration UNIQUE
    CONSTRAINT chk_students_registration_length
    CHECK (char_length(trim(registration)) BETWEEN 3 AND 40),
  status TEXT NOT NULL DEFAULT 'active'
    CONSTRAINT chk_students_status
    CHECK (status IN ('active', 'inactive', 'transferred')),
  attendance_rate NUMERIC(5,2) NOT NULL DEFAULT 100.00
    CONSTRAINT chk_students_attendance_rate
    CHECK (attendance_rate BETWEEN 0 AND 100),
  missing_assignments INTEGER NOT NULL DEFAULT 0
    CONSTRAINT chk_students_missing_assignments
    CHECK (missing_assignments >= 0),
  guardian_name TEXT NOT NULL
    CONSTRAINT chk_students_guardian_name_length
    CHECK (char_length(trim(guardian_name)) BETWEEN 2 AND 120),
  guardian_email TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.students IS 'Entidade central do dominio: estudantes acompanhados na avaliacao atitudinal (sem RLS no Marco 2).';

-- ----------------------------------------------------------------------------
-- Indices nas chaves estrangeiras e filtros frequentes
-- ----------------------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_students_school_class_id
  ON public.students (school_class_id);

CREATE INDEX IF NOT EXISTS idx_students_status
  ON public.students (status);

-- ----------------------------------------------------------------------------
-- Triggers de atualizacao automatica de updated_at
-- ----------------------------------------------------------------------------

DROP TRIGGER IF EXISTS trg_school_classes_updated_at ON public.school_classes;
CREATE TRIGGER trg_school_classes_updated_at
  BEFORE UPDATE ON public.school_classes
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_students_updated_at ON public.students;
CREATE TRIGGER trg_students_updated_at
  BEFORE UPDATE ON public.students
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();
