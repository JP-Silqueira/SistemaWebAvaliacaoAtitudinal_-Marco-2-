import type { EducationSegment, StudentStatus } from "@/types/domain";

export const STUDENT_STATUS_LABELS: Record<StudentStatus, string> = {
  active: "Ativo",
  inactive: "Inativo",
  transferred: "Transferido",
};

export const STUDENT_STATUS_STYLES: Record<
  StudentStatus,
  { badge: string; dot: string }
> = {
  active: {
    badge:
      "bg-status-active-bg text-status-active-fg border border-status-active-border",
    dot: "bg-status-active-dot",
  },
  inactive: {
    badge:
      "bg-status-inactive-bg text-status-inactive-fg border border-status-inactive-border",
    dot: "bg-status-inactive-dot",
  },
  transferred: {
    badge:
      "bg-status-transferred-bg text-status-transferred-fg border border-status-transferred-border",
    dot: "bg-status-transferred-dot",
  },
};

export const EDUCATION_SEGMENT_LABELS: Record<EducationSegment, string> = {
  fundamental_1: "Ensino Fundamental I",
  fundamental_2: "Ensino Fundamental II",
  high_school: "Ensino Médio",
};
