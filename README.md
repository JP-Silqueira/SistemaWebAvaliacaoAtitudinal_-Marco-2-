# EduAtitude — Sistema Web de Avaliação Atitudinal (Marco 2)

Sistema web voltado à **Avaliação Atitudinal e Socioemocional** na Educação Básica (Ensino Fundamental I, Fundamental II e Ensino Médio). A proposta da equipe transforma a observação atitudinal em um acompanhamento formativo contínuo, estruturado e não punitivo, orientado pelas competências da **BNCC**, pelo referencial multidimensional **Kindbegrip / CASEL**, pelo Sistema de Alerta Precoce **EdInsights / MTSS** e pelos princípios de transparência e auditoria da **LGPD** (Lei nº 13.709/2018), sem rankings classificatórios entre estudantes.

Este repositório corresponde ao **Marco 2 — Componentes, Banco e Visualização**, evoluindo a fundação do Marco 1 com arquitetura de rotas no App Router, design system com tokens e tema claro/escuro, banco PostgreSQL real via Supabase (migração + seed de 15 estudantes) e leitura no servidor via Server Components assíncronos.

> **URL pública na Vercel:** https://sistema-web-avaliacao-atitudinal-ma.vercel.app

---

## Capturas de Tela em Produção (Vercel)

### Listagem de Estudantes — Desktop (1280 px, tema claro e tema escuro)

![Listagem de estudantes em desktop no tema claro](./public/screenshots/students-desktop-light.png)

![Listagem de estudantes em desktop no tema escuro](./public/screenshots/students-desktop-dark.png)

### Detalhes do Estudante — Desktop (`<dl>` e botão voltar)

![Detalhes completos do estudante em produção](./public/screenshots/student-detail-desktop.png)

### Responsividade — Tablet (768 px) e Mobile (375 px)

| Tablet (768 px) | Mobile (375 px) |
| :---: | :---: |
| ![Listagem em tablet 768px](./public/screenshots/students-tablet.png) | ![Listagem em mobile 375px](./public/screenshots/students-mobile.png) |

---

## Integrantes da Equipe

- Cláudio Juliano Santos Alcântara
- João Pedro Santos Silqueira
- Maria Fernanda Andrade Rodrigues

---

## Stack Tecnológica

- **Runtime:** Node.js 24 (`v24.19.0`)
- **Framework Web:** Next.js 16 (`16.4.6`, App Router, Server Components, Turbopack)
- **Biblioteca de UI:** React 19 (`19.3.0`)
- **Linguagem:** TypeScript (`strict: true`)
- **Estilização:** Tailwind CSS 4 (`@theme inline` + design tokens), `clsx`, `tailwind-merge` e `class-variance-authority` (CVA)
- **Banco de Dados e BaaS:** Supabase (PostgreSQL 17, Supabase CLI local com Docker, `@supabase/supabase-js` e `@supabase/ssr`)
- **Hospedagem:** Vercel

---

## Pré-requisitos

- **Node.js 20+** (recomendado **Node 24 LTS**) e **npm**
- **Docker Desktop** em execução (necessário para o Supabase local)
- **Conta no Supabase** (para vincular o projeto remoto em produção)
- **Conta na Vercel** (para publicação da aplicação em URL pública)

---

## Como Executar Localmente

O projeto foi preparado para subir em menos de cinco minutos:

```bash
# 1. Instalar as dependências do projeto (inclui a Supabase CLI em devDependencies)
npm install

# 2. Criar o arquivo de variáveis de ambiente local a partir do modelo
cp .env.example .env.local

# 3. Subir os containers locais do Supabase (PostgreSQL, API, Auth, Storage e Studio)
npx supabase start

# 4. Aplicar migrações e popular o banco local com o seed dos 15 estudantes fictícios
npx supabase db reset

# 5. Iniciar a aplicação em modo de desenvolvimento
npm run dev
```

> **Dica:** Após executar `npx supabase start`, copie o `API_URL` e a `PUBLISHABLE_KEY` exibidos no terminal para `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` no arquivo `.env.local` (não versionado).

Acessos locais:
- **Aplicação:** `http://localhost:3000/` (redireciona automaticamente para `/students`)
- **Listagem de estudantes:** `http://localhost:3000/students`
- **Supabase Studio (Table Editor):** `http://localhost:54323`

Comandos auxiliares:

```bash
# Regenerar tipos TypeScript a partir do schema do Supabase local
npm run types

# Verificar tipagem TypeScript
npx tsc --noEmit

# Análise estática (ESLint)
npm run lint

# Build de produção
npm run build
```

---

## Instruções de Deploy (Supabase Remoto + Vercel)

### 1. Preparar o banco no Supabase remoto
```bash
# Autenticar na CLI (caso ainda não esteja logado)
npx supabase login

# Vincular este projeto local ao projeto criado no dashboard do Supabase
npx supabase link --project-ref <SEU_PROJECT_REF>

# Enviar as migrações versionadas para o banco remoto
npx supabase db push
```

> **Importante sobre o seed:** o comando `supabase db push` aplica apenas migrações — ele **não** executa o seed no remoto por design. Para popular os 15 estudantes fictícios em produção, copie o conteúdo de [supabase/seeds/seed.sql](./supabase/seeds/seed.sql) e execute-o manualmente no **SQL Editor** do painel do Supabase remoto.

### 2. Publicar na Vercel
1. Conecte o repositório GitHub (`https://github.com/JP-Silqueira/SistemaWebAvaliacaoAtitudinal_-Marco-2-.git`) a um novo projeto na **Vercel** (o Next.js é detectado automaticamente).
2. Em **Settings → Environment Variables**, adicione as variáveis obtidas no dashboard do Supabase remoto (**Settings → API**) para os ambientes **Production**, **Preview** e **Development**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
3. Execute o deploy e verifique a URL pública testando:
   - redirecionamento `/` → `/students`;
   - exibição da listagem com os 15 estudantes;
   - navegação para `/students/[studentId]` e retorno para a listagem;
   - página 404 personalizada em rotas inexistentes.
4. A aplicação está publicada e validada em https://sistema-web-avaliacao-atitudinal-ma.vercel.app (redirecionando `/` para `/students`).

---

## Estrutura de Arquivos

```text
SistemaWebAvaliacaoAtitudinal_Marco-2-/
├── docs/
│   ├── diagrama_mer.md                        # Documentação complementar do MER PostgreSQL (Marco 1)
│   └── diagrama_uml.md                        # Documentação complementar do UML (Marco 1)
├── public/
│   ├── screenshots/                           # Capturas de tela da aplicação em produção (desktop, tablet e mobile)
│   ├── uml.png                                # Diagrama UML de classes conceitual (Marco 1)
│   ├── der.png                                # Diagrama Entidade-Relacionamento PostgreSQL (Marco 1)
│   ├── mer.png                                # Cópia complementar do MER (Marco 1)
│   ├── mer.svg                                # Versão vetorial do MER
│   └── uml.svg                                # Versão vetorial do UML
├── src/
│   ├── app/
│   │   ├── globals.css                        # Design tokens em :root/[data-theme="dark"] e @theme inline (Cap. 5)
│   │   ├── layout.tsx                         # Layout raiz com script anti-FOUC, ThemeProvider e cabeçalho global (Cap. 6)
│   │   ├── page.tsx                           # Redirecionamento da raiz (/) para /students
│   │   ├── not-found.tsx                      # Página 404 personalizada com retorno à listagem
│   │   └── students/
│   │       ├── layout.tsx                     # Layout aninhado compartilhado entre listagem e detalhes de estudantes
│   │       ├── page.tsx                       # Listagem de estudantes (Server Component assíncrono — Cap. 6 e 9)
│   │       ├── loading.tsx                    # Esqueleto de carregamento automático via Suspense (Server Component)
│   │       ├── error.tsx                      # Error Boundary com botão de recuperação reset() (Client Component)
│   │       └── [studentId]/
│   │           ├── layout.tsx                 # Layout de detalhes com botão de voltar para /students
│   │           ├── page.tsx                   # Detalhes completos do estudante em <dl> com params Promise (Next.js 16)
│   │           └── loading.tsx                # Esqueleto de carregamento da tela de detalhes
│   ├── components/
│   │   ├── students/
│   │   │   └── student-card.tsx               # Card clicável (Server Component) exibindo nome, matrícula e estado da matrícula
│   │   ├── theme/
│   │   │   └── theme-toggle.tsx               # Botão acessível para alternar tema claro/escuro
│   │   └── ui/
│   │       ├── button.tsx                     # Botão com variantes tipadas via CVA (variant e size)
│   │       └── text-field.tsx                 # Campo de texto com variantes tipadas via CVA e acessibilidade
│   ├── lib/
│   │   ├── data/
│   │   │   └── index.ts                       # Camada de leitura no servidor: listStudents(), getStudent() e getSchoolClass()
│   │   ├── domain/
│   │   │   └── student-status.ts              # Rótulos e classes semânticas por token para status de matrícula e segmentos
│   │   ├── supabase/
│   │   │   ├── client.ts                      # Cliente Supabase para navegador (createBrowserClient)
│   │   │   └── server.ts                      # Cliente Supabase para servidor (createServerClient + server-only + cookies)
│   │   ├── theme/
│   │   │   ├── constants.ts                   # Constantes de tema e script anti-FOUC compartilhados entre SSR e cliente
│   │   │   └── theme-provider.tsx             # Contexto ThemeProvider e hook useTheme sincronizados com data-theme
│   │   └── utils/
│   │       └── cn.ts                          # Utilitário cn() combinando clsx e tailwind-merge
│   ├── types/
│   │   ├── domain.ts                          # Tipos de domínio da aplicação (Marco 1)
│   │   └── database.types.ts                  # Tipos gerados automaticamente a partir do schema Supabase (`npm run types`)
│   └── proxy.ts                               # Proxy do Next.js 16 (preparado para autenticação no Cap. 10)
├── supabase/
│   ├── config.toml                            # Configuração do projeto Supabase local (apontando seed para ./seeds/seed.sql)
│   ├── migrations/
│   │   └── 20261208203000_initial_schema.sql  # Migration inicial com pgcrypto, school_classes, students, CHECKs e triggers
│   └── seeds/
│       └── seed.sql                           # Carga inicial com 3 turmas e 15 estudantes fictícios (todos os status)
├── .env.example                               # Modelo versionado de variáveis de ambiente
├── next.config.ts                             # Configuração Next.js 16 (Cache Components + Partial Prefetching + Turbopack)
├── package.json                               # Dependências e scripts (incluindo `npm run types`)
└── README.md                                  # Documentação operacional, modelagem e design do Marco 2
```

---

## Decisões de Modelagem

Os diagramas conceituais e relacionais do Marco 1 permanecem versionados no repositório ([public/uml.png](./public/uml.png) e [public/der.png](./public/der.png)).

- **Escopo da migration no Marco 2:** conforme a especificação do Capítulo 8, a migration inicial materializa a entidade central `students` e a tabela estrutural `school_classes` (já modelada como chave estrangeira obrigatória de `students` no Marco 1), omitindo temporariamente `teachers`, `attitude_evaluations` e demais tabelas futuras até os próximos marcos.
- **Campos de `students`:** preserva `id` (`UUID PRIMARY KEY DEFAULT gen_random_uuid()` com extensão `pgcrypto` habilitada explicitamente), `school_class_id` (FK para `school_classes` com `ON DELETE RESTRICT`), `name`, `registration`, `status`, `attendance_rate` (`NUMERIC(5,2)` sem ponto flutuante binário), `missing_assignments`, `guardian_name`, `guardian_email`, `created_at` e `updated_at` (`TIMESTAMPTZ NOT NULL DEFAULT now()`, com trigger `set_updated_at()`).
- **Por que `registration` é `UNIQUE`:** o número de matrícula identifica univocamente cada estudante na instituição; a restrição `UNIQUE` no PostgreSQL impede duplicidade cadastral mesmo sob inserções concorrentes.
- **Por que `name` e `status` têm `CHECK`:**
  - `name` possui `CHECK (char_length(trim(name)) BETWEEN 2 AND 120)` para impedir nomes vazios, compostos apenas por espaços ou desproporcionais.
  - `status` possui `CHECK (status IN ('active', 'inactive', 'transferred'))` para restringir a coluna estritamente aos estados válidos do domínio `StudentStatus`.
- **Por que ainda não há RLS:** este marco é **explicitamente sem RLS** por decisão didática. O foco é validar a cadeia completa de leitura (PostgreSQL → `@supabase/ssr` → Server Components → Vercel) com dados 100% fictícios. As políticas de Row Level Security serão implementadas no Capítulo 11 junto à autenticação.

---

## Decisões de Design e Estilização (Capítulo 5)

- **Design Tokens (`src/app/globals.css`):** todas as cores, raios de borda, tipografia, sombras e espaçamentos principais são definidos como custom properties em `:root` / `[data-theme="dark"]` e mapeados em `@theme inline`. Nenhum componente JSX utiliza códigos hexadecimais literais nem valores mágicos de espaçamento.
- **Paleta e Contraste:** tema claro em superfície neutra (`--bg` / `--surface`) com primária azul institucional (`--primary`) e badges semânticos dedicados para `Ativo`, `Inativo` e `Transferido`; tema escuro com contraste elevado (WCAG AA) para leitura prolongada.
- **Tema Claro/Escuro sem FOUC:** `ThemeProvider` sincroniza `data-theme` no elemento `<html>` e `localStorage`, apoiado por um script síncrono no `<head>` de `src/app/layout.tsx` que aplica o tema preferido antes da primeira pintura.
- **Componentes CVA e Acessibilidade:** `Button` e `TextField` implementam variantes (`variant`, `size`) fortemente tipadas com `class-variance-authority` e composição sem conflito via `cn()`. Todos os links, cartões e botões expõem foco visível (`focus-visible:outline-ring`).
- **Listagem vs. Detalhe:** conforme especificado no Marco 2, os cartões da listagem (`/students`) exibem exclusivamente **nome**, **matrícula** e **estado da matrícula**; todos os demais dados do estudante são apresentados em `<dl>` na tela `/students/[studentId]`.
- **Breakpoints responsivos:** testado e ajustado para **375 px** (mobile, 1 coluna), **768 px** (tablet, `sm:` 2 colunas) e **1280 px** (desktop, `lg:` 3 colunas).

---

## Limitações Conhecidas

- **Dados fictícios, sem autenticação, sem RLS, operações apenas de leitura.**
- Não há criação, edição ou exclusão de estudantes neste marco (mutações e validação com Zod entram nos marcos seguintes).
- Os registros do seed são públicos para leitura no Supabase enquanto o RLS não é habilitado no Capítulo 11.
