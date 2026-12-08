-- ============================================================================
-- EduAtitude — Seed de Demonstracao (Marco 2 — Capitulo 8)
--
-- Dados exclusivamente ficticios para fins didaticos (LGPD).
-- Popula as 3 turmas e os 15 estudantes ficticios definidos no Marco 1,
-- cobrindo todos os estados validos de matricula:
--   - 10 active
--   -  3 inactive
--   -  2 transferred
-- ============================================================================

INSERT INTO public.school_classes (id, name, segment, grade, school_year, created_at, updated_at)
VALUES
  (
    'd4e5f6a7-1001-4a01-8b01-1a2b3c4d5e01',
    '5º Ano A',
    'fundamental_1',
    '5º Ano',
    2026,
    '2026-02-01T08:00:00.000Z',
    '2026-02-01T08:00:00.000Z'
  ),
  (
    'd4e5f6a7-1002-4a02-8b02-1a2b3c4d5e02',
    '8º Ano B',
    'fundamental_2',
    '8º Ano',
    2026,
    '2026-02-01T08:05:00.000Z',
    '2026-02-01T08:05:00.000Z'
  ),
  (
    'd4e5f6a7-1003-4a03-8b03-1a2b3c4d5e03',
    '2º Ano A',
    'high_school',
    '2º Ano EM',
    2026,
    '2026-02-01T08:10:00.000Z',
    '2026-02-01T08:10:00.000Z'
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.students (
  id,
  school_class_id,
  name,
  registration,
  status,
  attendance_rate,
  missing_assignments,
  guardian_name,
  guardian_email,
  created_at,
  updated_at
)
VALUES
  -- Turma 5º Ano A (Fundamental I)
  (
    '3f2504e0-4f89-41d3-9a0c-0305e82c3301',
    'd4e5f6a7-1001-4a01-8b01-1a2b3c4d5e01',
    'Lucas Ferreira Lima',
    '2026-F1-001',
    'active',
    98.00,
    0,
    'Marcos Lima',
    'marcos.lima@exemplo.edu.br',
    '2026-02-02T11:00:00.000Z',
    '2026-03-22T14:15:00.000Z'
  ),
  (
    '7c9e6679-7425-40de-944b-e07fc1f90002',
    'd4e5f6a7-1001-4a01-8b01-1a2b3c4d5e01',
    'Beatriz Almeida Costa',
    '2026-F1-002',
    'active',
    92.00,
    1,
    'Cláudia Costa',
    'claudia.costa@exemplo.edu.br',
    '2026-02-02T11:05:00.000Z',
    '2026-03-18T13:20:00.000Z'
  ),
  (
    '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb03',
    'd4e5f6a7-1001-4a01-8b01-1a2b3c4d5e01',
    'Gabriel Ribeiro Rocha',
    '2026-F1-003',
    'active',
    81.00,
    3,
    'Renata Rocha',
    'renata.rocha@exemplo.edu.br',
    '2026-02-02T11:10:00.000Z',
    '2026-03-25T10:40:00.000Z'
  ),
  (
    '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4b04',
    'd4e5f6a7-1001-4a01-8b01-1a2b3c4d5e01',
    'Sophia Mendes Barbosa',
    '2026-F1-004',
    'transferred',
    95.00,
    0,
    'Eduardo Barbosa',
    'eduardo.barbosa@exemplo.edu.br',
    '2026-02-02T11:15:00.000Z',
    '2026-03-12T16:00:00.000Z'
  ),
  (
    '6ba7b810-9dad-41d1-80b4-00c04fd43005',
    'd4e5f6a7-1001-4a01-8b01-1a2b3c4d5e01',
    'Thiago Nogueira Duarte',
    '2026-F1-005',
    'active',
    72.00,
    5,
    'Fernanda Duarte',
    'fernanda.duarte@exemplo.edu.br',
    '2026-02-02T11:20:00.000Z',
    '2026-03-24T09:10:00.000Z'
  ),

  -- Turma 8º Ano B (Fundamental II)
  (
    '550e8400-e29b-41d4-a716-446655440006',
    'd4e5f6a7-1002-4a02-8b02-1a2b3c4d5e02',
    'Juliana Pires Vieira',
    '2026-F2-011',
    'active',
    96.00,
    0,
    'Patrícia Vieira',
    'patricia.vieira@exemplo.edu.br',
    '2026-02-03T12:00:00.000Z',
    '2026-03-21T18:15:00.000Z'
  ),
  (
    'f47ac10b-58cc-4372-a567-0e02b2c3d407',
    'd4e5f6a7-1002-4a02-8b02-1a2b3c4d5e02',
    'Enzo Martins Prado',
    '2026-F2-012',
    'inactive',
    79.00,
    3,
    'Sérgio Prado',
    'sergio.prado@exemplo.edu.br',
    '2026-02-03T12:05:00.000Z',
    '2026-03-19T15:30:00.000Z'
  ),
  (
    'c9bf9e57-1685-4c89-bafb-ff5af830be08',
    'd4e5f6a7-1002-4a02-8b02-1a2b3c4d5e02',
    'Mariana Cardoso Silva',
    '2026-F2-013',
    'active',
    91.00,
    1,
    'Daniela Silva',
    'daniela.silva@exemplo.edu.br',
    '2026-02-03T12:10:00.000Z',
    '2026-03-20T11:45:00.000Z'
  ),
  (
    '2c5ea4c0-4067-4cb5-a23d-4b2f0e9a1009',
    'd4e5f6a7-1002-4a02-8b02-1a2b3c4d5e02',
    'Matheus Henrique Sousa',
    '2026-F2-014',
    'active',
    68.00,
    6,
    'Valéria Sousa',
    'valeria.sousa@exemplo.edu.br',
    '2026-02-03T12:15:00.000Z',
    '2026-03-21T14:40:00.000Z'
  ),
  (
    '886313e1-3b8a-4372-9b90-0c9aee199e10',
    'd4e5f6a7-1002-4a02-8b02-1a2b3c4d5e02',
    'Letícia Ramos Cruz',
    '2026-F2-015',
    'inactive',
    88.00,
    1,
    'Marcelo Cruz',
    'marcelo.cruz@exemplo.edu.br',
    '2026-02-03T12:20:00.000Z',
    '2026-03-15T17:10:00.000Z'
  ),

  -- Turma 2º Ano A (Ensino Médio)
  (
    '0a2f4b8c-7e1d-4f3a-9c5b-8d6e2a1f0011',
    'd4e5f6a7-1003-4a03-8b03-1a2b3c4d5e03',
    'Arthur Fonseca Ramos',
    '2026-EM-021',
    'active',
    94.00,
    0,
    'Luciana Ramos',
    'luciana.ramos@exemplo.edu.br',
    '2026-02-04T10:00:00.000Z',
    '2026-03-09T08:10:00.000Z'
  ),
  (
    '4e8d2a1f-9c3b-4e7a-8f1d-6b5c4a3e0012',
    'd4e5f6a7-1003-4a03-8b03-1a2b3c4d5e03',
    'Camila Teixeira Guimarães',
    '2026-EM-022',
    'active',
    83.00,
    2,
    'André Guimarães',
    'andre.guimaraes@exemplo.edu.br',
    '2026-02-04T10:05:00.000Z',
    '2026-03-18T10:25:00.000Z'
  ),
  (
    '7a1c9e4b-2d6f-48a3-b5e2-1f9c8d7a0013',
    'd4e5f6a7-1003-4a03-8b03-1a2b3c4d5e03',
    'Felipe Santana Antunes',
    '2026-EM-023',
    'active',
    71.00,
    5,
    'Mônica Antunes',
    'monica.antunes@exemplo.edu.br',
    '2026-02-04T10:10:00.000Z',
    '2026-03-23T08:30:00.000Z'
  ),
  (
    'b3d7f1a5-6c8e-49b2-a4d1-9e3f7c5a0014',
    'd4e5f6a7-1003-4a03-8b03-1a2b3c4d5e03',
    'Larissa Moura Cavalcanti',
    '2026-EM-024',
    'transferred',
    97.00,
    0,
    'Jorge Cavalcanti',
    'jorge.cavalcanti@exemplo.edu.br',
    '2026-02-04T10:15:00.000Z',
    '2026-03-14T16:45:00.000Z'
  ),
  (
    'e9c4a2b8-5f7d-41e6-8a3c-2b4d6f8a0015',
    'd4e5f6a7-1003-4a03-8b03-1a2b3c4d5e03',
    'Rafael Oliveira Mendes',
    '2026-EM-025',
    'inactive',
    85.00,
    2,
    'Simone Mendes',
    'simone.mendes@exemplo.edu.br',
    '2026-02-04T10:20:00.000Z',
    '2026-03-20T12:00:00.000Z'
  )
ON CONFLICT (id) DO NOTHING;
