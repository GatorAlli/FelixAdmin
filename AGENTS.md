# Felix Controls Limited Admin

## Project

The Felix Controls Limited admin app manages internal orders and users. It uses React, TypeScript, Next.js, Tailwind CSS v4, Drizzle ORM, PostgreSQL, and Better Auth.

## Working agreements (all agents)

- Run `npx prettier --write <file>` on every file you create or edit, immediately after writing it. Claude Code does this automatically via `.claude/hooks/format.mjs`; every other agent must run it manually.
- Whenever a file or folder is added, removed, renamed, or repurposed, update the "Project file structure" section below in the same change.
- AGENTS.md is the source of truth. CLAUDE.md imports it and adds Claude Code-specific notes. Keep all shared rules here.
- If anything is even remotely unclear, ask the user before acting.
- Follow Conventional Commits using the `conventional-commit` skill.
- Be short and concise.

## Project skills

| Skill                                                                                                        | Source                       | When to use                                                                                          |
| ------------------------------------------------------------------------------------------------------------ | ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| [felix-orders](.agents/skills/felix-orders/SKILL.md)                                                         | project                      | Order forms, supplier/expense rows, currency calculations, references, summaries, Settings catalogs. |
| [felix-user-access](.agents/skills/felix-user-access/SKILL.md)                                               | project                      | Authentication, roles, invitations, user removal, idle sessions.                                     |
| [felix-order-documents](.agents/skills/felix-order-documents/SKILL.md)                                       | project                      | Private uploads, downloads, deletion, supplier attachments.                                          |
| [better-auth-best-practices](.agents/skills/better-auth-best-practices/SKILL.md)                             | better-auth/skills           | General Better Auth configuration guidance.                                                          |
| [better-auth-security-best-practices](.agents/skills/better-auth-security-best-practices/SKILL.md)           | better-auth/skills           | Better Auth security hardening.                                                                      |
| [create-auth](.agents/skills/create-auth/SKILL.md)                                                           | better-auth/skills           | Scaffolding a new Better Auth instance.                                                              |
| [email-and-password-best-practices](.agents/skills/email-and-password-best-practices/SKILL.md)               | better-auth/skills           | Email/password auth flows.                                                                           |
| [organization-best-practices](.agents/skills/organization-best-practices/SKILL.md)                           | better-auth/skills           | Better Auth organization plugin (not currently used, kept for reference).                            |
| [two-factor-authentication-best-practices](.agents/skills/two-factor-authentication-best-practices/SKILL.md) | better-auth/skills           | Better Auth 2FA plugin (not currently used, kept for reference).                                     |
| [postgres-drizzle](.agents/skills/postgres-drizzle/SKILL.md)                                                 | ccheney/robust-skills        | PostgreSQL and Drizzle schemas, queries, migrations, relations, and performance.                     |
| [supabase](.agents/skills/supabase/SKILL.md)                                                                 | supabase/agent-skills        | General Supabase guidance.                                                                           |
| [supabase-postgres-best-practices](.agents/skills/supabase-postgres-best-practices/SKILL.md)                 | supabase/agent-skills        | Postgres schema/query/indexing/locking guidance; use for any schema or SQL change.                   |
| [frontend-design](.agents/skills/frontend-design/SKILL.md)                                                   | vercel-labs/agent-eval       | Building polished, non-generic UI.                                                                   |
| [tailwind-v4](.agents/skills/tailwind-v4/SKILL.md)                                                           | mastra-ai/mastra             | Writing, reviewing, and migrating Tailwind classes.                                                  |
| [tailwind-4-docs](.agents/skills/tailwind-4-docs/SKILL.md)                                                   | lombiq/tailwind-agent-skills | Tailwind v4 documentation lookup and migration checks.                                               |
| [conventional-commit](.agents/skills/conventional-commit/SKILL.md)                                           | github/awesome-copilot       | Writing commit messages.                                                                             |
| [create-readme](.agents/skills/create-readme/SKILL.md)                                                       | github/awesome-copilot       | Writing/updating README.md.                                                                          |

Paths above are relative to this repository. Read the relevant source files; skills describe current contracts and do not replace the user's requested changes.

## Commands

| Command                                   | Purpose                                                                                      |
| ----------------------------------------- | -------------------------------------------------------------------------------------------- |
| `npm run dev`                             | Start the Next.js dev server.                                                                |
| `npm run build`                           | Production build.                                                                            |
| `npm run start`                           | Run the production build.                                                                    |
| `npm run lint`                            | ESLint.                                                                                      |
| `npm run format`                          | Prettier, write mode, whole repo.                                                            |
| `npm run format:check`                    | Prettier, check mode, whole repo.                                                            |
| `node --import tsx --test <file>.test.ts` | Run a test file. The user-management service test requires a disposable PostgreSQL database. |

## Project file structure

The tree lists tracked project files and excludes runtime order attachments.

```text
. # Felix Controls admin app
├── .agents/                                                     # Project agent configuration
│   └── skills/                                                  # Canonical project skills, discovered here by Codex
│       ├── better-auth-best-practices/                          # better-auth-best-practices skill
│       │   └── SKILL.md                                         # Better Auth general best practices
│       ├── better-auth-security-best-practices/                 # better-auth-security-best-practices skill
│       │   └── SKILL.md                                         # Better Auth security best practices
│       ├── conventional-commit/                                 # conventional-commit skill
│       │   └── SKILL.md                                         # Conventional Commits message format
│       ├── create-auth/                                         # create-auth skill
│       │   └── SKILL.md                                         # Scaffolding a new Better Auth instance
│       ├── create-readme/                                       # create-readme skill
│       │   └── SKILL.md                                         # Writing/updating README.md
│       ├── email-and-password-best-practices/                   # email-and-password-best-practices skill
│       │   └── SKILL.md                                         # Better Auth email/password flows
│       ├── felix-order-documents/                               # Project skill: order/supplier document uploads
│       │   ├── SKILL.md                                         # Contract description
│       │   └── agents/                                          # Agent discovery metadata
│       │       └── openai.yaml                                  # OpenAI-agent skill metadata
│       ├── felix-orders/                                        # Project skill: order forms and currency calculations
│       │   ├── SKILL.md                                         # Contract description
│       │   └── agents/                                          # Agent discovery metadata
│       │       └── openai.yaml                                  # OpenAI-agent skill metadata
│       ├── felix-user-access/                                   # Project skill: auth, roles, invitations
│       │   ├── SKILL.md                                         # Contract description
│       │   └── agents/                                          # Agent discovery metadata
│       │       └── openai.yaml                                  # OpenAI-agent skill metadata
│       ├── frontend-design/                                     # Non-generic UI design guidance
│       │   ├── LICENSE.txt                                      # Frontend design skill license
│       │   └── SKILL.md                                         # frontend-design skill instructions
│       ├── organization-best-practices/                         # organization-best-practices skill
│       │   └── SKILL.md                                         # Better Auth organization plugin (unused, reference)
│       ├── postgres-drizzle/                                    # PostgreSQL and Drizzle ORM guidance
│       │   ├── SKILL.md                                         # Workflow and reference index
│       │   └── references/                                      # Schema, migrations, queries, and performance guides
│       │       ├── CHEATSHEET.md                                # Quick reference for Drizzle operations
│       │       ├── MIGRATIONS.md                                # Drizzle migration workflows
│       │       ├── PERFORMANCE.md                               # PostgreSQL performance guidance
│       │       ├── POSTGRES.md                                  # PostgreSQL configuration and usage
│       │       ├── QUERIES.md                                   # Drizzle query patterns
│       │       ├── RELATIONS.md                                 # Drizzle relation definitions
│       │       └── SCHEMA.md                                    # Drizzle schema definitions
│       ├── supabase-postgres-best-practices/                    # Postgres schema/query/index/lock guidance
│       │   ├── CHANGELOG.md                                     # Upstream skill release history
│       │   ├── SKILL.md                                         # supabase-postgres-best-practices skill instructions
│       │   └── references/                                      # PostgreSQL best practices by topic
│       │       ├── _contributing.md                             # Guide to contributing PostgreSQL rules
│       │       ├── _sections.md                                 # Rule categories and priorities
│       │       ├── _template.md                                 # Template for a PostgreSQL rule
│       │       ├── advanced-full-text-search.md                 # PostgreSQL guidance on full text search
│       │       ├── advanced-jsonb-indexing.md                   # PostgreSQL guidance on jsonb indexing
│       │       ├── conn-idle-timeout.md                         # PostgreSQL guidance on idle timeout
│       │       ├── conn-limits.md                               # PostgreSQL guidance on limits
│       │       ├── conn-pooling.md                              # PostgreSQL guidance on pooling
│       │       ├── conn-prepared-statements.md                  # PostgreSQL guidance on prepared statements
│       │       ├── data-batch-inserts.md                        # PostgreSQL guidance on batch inserts
│       │       ├── data-n-plus-one.md                           # PostgreSQL guidance on n plus one
│       │       ├── data-pagination.md                           # PostgreSQL guidance on pagination
│       │       ├── data-upsert.md                               # PostgreSQL guidance on upsert
│       │       ├── lock-advisory.md                             # PostgreSQL guidance on advisory
│       │       ├── lock-deadlock-prevention.md                  # PostgreSQL guidance on deadlock prevention
│       │       ├── lock-short-transactions.md                   # PostgreSQL guidance on short transactions
│       │       ├── lock-skip-locked.md                          # PostgreSQL guidance on skip locked
│       │       ├── monitor-explain-analyze.md                   # PostgreSQL guidance on explain analyze
│       │       ├── monitor-pg-stat-statements.md                # PostgreSQL guidance on pg stat statements
│       │       ├── monitor-vacuum-analyze.md                    # PostgreSQL guidance on vacuum analyze
│       │       ├── query-composite-indexes.md                   # PostgreSQL guidance on composite indexes
│       │       ├── query-covering-indexes.md                    # PostgreSQL guidance on covering indexes
│       │       ├── query-index-types.md                         # PostgreSQL guidance on index types
│       │       ├── query-missing-indexes.md                     # PostgreSQL guidance on missing indexes
│       │       ├── query-partial-indexes.md                     # PostgreSQL guidance on partial indexes
│       │       ├── schema-constraints.md                        # PostgreSQL guidance on constraints
│       │       ├── schema-data-types.md                         # PostgreSQL guidance on data types
│       │       ├── schema-foreign-key-indexes.md                # PostgreSQL guidance on foreign key indexes
│       │       ├── schema-lowercase-identifiers.md              # PostgreSQL guidance on lowercase identifiers
│       │       ├── schema-partitioning.md                       # PostgreSQL guidance on partitioning
│       │       ├── schema-primary-keys.md                       # PostgreSQL guidance on primary keys
│       │       ├── security-privileges.md                       # PostgreSQL guidance on privileges
│       │       ├── security-rls-basics.md                       # PostgreSQL guidance on rls basics
│       │       └── security-rls-performance.md                  # PostgreSQL guidance on rls performance
│       ├── supabase/                                            # Supabase general guidance
│       │   ├── CHANGELOG.md                                     # Upstream skill release history
│       │   ├── SKILL.md                                         # supabase skill instructions
│       │   ├── assets/                                          # Supabase feedback assets
│       │   │   └── feedback-issue-template.md                   # Supabase feedback issue template
│       │   └── references/                                      # Supabase skill references
│       │       └── skill-feedback.md                            # How to give feedback on the Supabase skill
│       ├── tailwind-4-docs/                                     # Tailwind v4 documentation lookup, with a docs-sync script
│       │   ├── SKILL.md                                         # tailwind-4-docs skill instructions
│       │   ├── references/                                      # Tailwind v4 reference material
│       │   │   ├── docs-source.txt                              # Upstream Tailwind documentation source
│       │   │   ├── engineering-playbook.md                      # Tailwind implementation guidance
│       │   │   └── gotchas.md                                   # Common Tailwind v4 pitfalls
│       │   └── scripts/                                         # Tailwind documentation utilities
│       │       └── sync_tailwind_docs.py                        # Syncs the upstream Tailwind docs
│       ├── tailwind-v4/                                         # tailwind-v4 skill
│       │   └── SKILL.md                                         # Tailwind v4 usage and v3→v4 migration guide
│       └── two-factor-authentication-best-practices/            # two-factor-authentication-best-practices skill
│           └── SKILL.md                                         # Better Auth 2FA plugin (unused, reference)
├── .aider-desk/                                                 # AiderDesk project configuration
│   └── skills/                                                  # Symlinks into .agents/skills for Aider
│       ├── better-auth-best-practices                           # Link to the better-auth-best-practices skill
│       ├── better-auth-security-best-practices                  # Link to the better-auth-security-best-practices skill
│       ├── create-auth                                          # Link to the create-auth skill
│       ├── email-and-password-best-practices                    # Link to the email-and-password-best-practices skill
│       ├── organization-best-practices                          # Link to the organization-best-practices skill
│       ├── supabase                                             # Link to the supabase skill
│       ├── supabase-postgres-best-practices                     # Link to the supabase-postgres-best-practices skill
│       └── two-factor-authentication-best-practices             # Link to the two-factor-authentication-best-practices skill
├── .claude/                                                     # Claude Code project configuration
│   ├── hooks/                                                   # Claude Code tool hooks
│   │   └── format.mjs                                           # PostToolUse hook: prettier --write on the edited file
│   ├── settings.json                                            # Registers the format hook for Edit/Write/MultiEdit
│   └── skills/                                                  # Skill symlinks for Claude Code discovery
│       ├── conventional-commit                                  # Link to the conventional-commit skill
│       ├── create-readme                                        # Link to the create-readme skill
│       ├── frontend-design                                      # Link to the frontend-design skill
│       ├── tailwind-4-docs                                      # Link to the tailwind-4-docs skill
│       └── tailwind-v4                                          # Link to the tailwind-v4 skill
├── .cpanel.yml                                                  # cPanel Git deployment entry point
├── .github/                                                     # GitHub configuration
│   └── workflows/                                              # GitHub Actions workflows
│       └── build-cpanel.yml                                     # Build and publish the encrypted Namecheap runtime
├── .gitignore                                                   # Git ignore rules for local and generated files
├── .prettierignore                                              # Paths Prettier skips
├── .prettierrc                                                  # Prettier config (Tailwind plugin, tailwindFunctions)
├── .vscode/                                                     # VS Code workspace configuration
│   └── settings.json                                            # Editor Tailwind IntelliSense config
├── AGENTS.md                                                    # This file: canonical agent instructions
├── CLAUDE.md                                                    # Imports AGENTS.md; Claude Code-only notes
├── README.md                                                    # create-next-app boilerplate readme
├── app/                                                         # Next.js App Router pages and endpoints
│   ├── (pages)/                                                 # Authenticated routes, wrapped by layout.tsx's session check
│   │   ├── home/                                                # Order list and bulk actions
│   │   │   ├── TableBody.tsx                                    # Orders list table, client-side row actions
│   │   │   ├── actions.ts                                       # Server actions: delete/bulk-manage orders
│   │   │   ├── loading.tsx                                      # Orders list loading screen
│   │   │   └── page.tsx                                         # Orders list page
│   │   ├── layout.tsx                                           # Requires a session, mounts the idle-session monitor
│   │   ├── order_form/                                          # Order creation and editing
│   │   │   ├── DocumentFileInput.tsx                            # File picker control for document uploads
│   │   │   ├── OrderDocuments.tsx                               # Order-level document list/upload UI
│   │   │   ├── PageBody.tsx                                     # Order form state, calculations, save orchestration
│   │   │   ├── SupplierDocument.tsx                             # Per-supplier attachment dialog
│   │   │   ├── (new)/                                           # Route group so /order_form has its own loading screen
│   │   │   │   ├── loading.tsx                                  # New-order loading screen
│   │   │   │   └── page.tsx                                     # New-order route
│   │   │   ├── [edit_slug]/                                     # Dynamic route for editing an order
│   │   │   │   ├── loading.tsx                                  # Saved-order loading screen
│   │   │   │   └── page.tsx                                     # Edit-existing-order route
│   │   │   └── actions.ts                                       # Server actions: save/validate orders
│   │   ├── settings/                                            # Catalog settings and user administration
│   │   │   ├── SettingsLists.tsx                                # Supplier/customer/expense catalog editor UI
│   │   │   ├── UsersTable.tsx                                   # User management table UI
│   │   │   ├── actions.ts                                       # Server actions: save catalogs
│   │   │   ├── loading.tsx                                      # Settings loading screen
│   │   │   ├── page.tsx                                         # Settings: guests view, managers edit, admin-only user table
│   │   │   └── user-actions.ts                                  # Server actions: invite/edit/remove users
│   │   └── summary/                                             # Order summary and totals
│   │       ├── TableBody.tsx                                    # Aggregated summary table
│   │       ├── loading.tsx                                      # Summary loading screen
│   │       └── page.tsx                                         # Summary route
│   ├── api/                                                     # Next.js route handlers
│   │   ├── auth/                                                # Better Auth API routes
│   │   │   └── [...all]/                                        # Catch-all authentication endpoint
│   │   │       └── route.ts                                     # Better Auth catch-all handler
│   │   └── orders/                                              # Order API routes
│   │       └── [orderId]/                                       # Endpoints scoped to one order
│   │           └── documents/                                   # Order document upload and management
│   │               ├── [documentId]/                            # Endpoints scoped to one document
│   │               │   └── route.ts                             # Download/delete a single document
│   │               └── route.ts                                 # Upload a document
│   ├── components/                                              # Components shared by app routes
│   │   └── signOutButton.tsx                                    # Sign-out action button
│   ├── globals.css                                              # Tailwind entry point and theme tokens
│   ├── layout.tsx                                               # Root layout: fonts, shared styles
│   ├── page.tsx                                                 # Public sign-in page
│   └── set-password/                                            # Invitation and password reset flow
│       ├── SetPasswordForm.tsx                                  # Password-creation/reset form
│       └── page.tsx                                             # Set-password route (invitation/reset callback)
├── components.json                                              # shadcn CLI config
├── components/                                                  # Reusable React components
│   ├── auth/                                                    # Authentication UI helpers
│   │   └── idle-session-monitor.tsx                             # Client idle-timeout warning/logout
│   ├── loading/                                                 # Placeholders used by the route loading.tsx files
│   │   ├── order-skeleton.tsx                                   # Frame shared by the two order loading screens
│   │   ├── skeleton.tsx                                         # Shimmer block and screen-reader status message
│   │   └── table-workspace-skeleton.tsx                         # Home/Summary table loading layout
│   ├── ui/                                                      # shadcn-style primitives (base-ui wrappers)
│   │   ├── button.tsx                                           # Button + buttonVariants
│   │   ├── checkbox.tsx                                         # Checkbox
│   │   ├── input.tsx                                            # Input
│   │   ├── label.tsx                                            # Label
│   │   ├── money-input.tsx                                      # Currency-aware numeric input
│   │   ├── select.tsx                                           # Select
│   │   └── textarea.tsx                                         # Textarea
│   └── view/                                                    # Shared application views
│       └── navbar/                                              # Application navigation layout
│           └── navbar.tsx                                       # Top navigation bar
├── compose.yaml                                                 # Local Postgres dev container
├── docker/                                                      # Local service configuration
│   └── postgres/                                                # Local PostgreSQL bootstrap and schema
│       ├── init.sql                                             # Local dev role/database bootstrap
│       └── schema.sql                                           # Reference schema dump for local Postgres
├── docs/                                                        # Project documentation
│   ├── reports/                                                 # Project reports
│   │   └── user-management-code-report.md                       # Snapshot report of user-management change set
│   └── user-management.md                                       # User-management contract/behavior notes
├── drizzle.config.ts                                            # Drizzle Kit config (migrations, schema path)
├── eslint.config.mjs                                            # ESLint flat config (next core-web-vitals + ts)
├── lib/                                                         # Shared application logic
│   ├── auth.ts                                                  # Better Auth server instance (app-wide)
│   ├── betterAuth/                                              # Better Auth configuration, clients, and sessions
│   │   ├── auth-cli.ts                                          # Standalone Better Auth instance for CLI scripts
│   │   ├── auth-client.ts                                       # Browser Better Auth client
│   │   ├── auth-options.ts                                      # Shared Better Auth config (hashing, app name, etc.)
│   │   ├── idle-session.test.ts                                 # Tests for idle-session timing logic
│   │   ├── idle-session.ts                                      # Idle warning/logout timing constants and state
│   │   ├── password-reset.test.ts                               # Tests for password-reset token flow
│   │   └── session.ts                                           # requireUser/requireSession helpers
│   ├── document-files.test.ts                                   # Tests for document metadata/validation helpers
│   ├── document-files.ts                                        # Document size limit and metadata types
│   ├── document-uploads.test.ts                                 # Tests for client upload orchestration
│   ├── document-uploads.ts                                      # Browser-side document upload helper
│   ├── documents/                                               # Order document access and storage
│   │   ├── access.ts                                            # Authorization checks for document routes
│   │   ├── storage.test.ts                                      # Tests for private filesystem storage
│   │   └── storage.ts                                           # Private filesystem read/write/delete for document bytes
│   ├── drizzle/                                                 # Database schemas, queries, and order calculations
│   │   ├── auth-schema.ts                                       # Better Auth's Drizzle tables (better_auth schema)
│   │   ├── currency.test.ts                                     # Tests for currency conversion helpers
│   │   ├── currency.ts                                          # Supplier columns, currency conversion
│   │   ├── custom-suppliers.ts                                  # Custom (non-built-in) supplier row helpers
│   │   ├── datalist-values.ts                                   # Default suggestion lists for Settings catalogs
│   │   ├── drizzle-index.ts                                     # Drizzle db client instance
│   │   ├── expenses.ts                                          # Miscellaneous expense row helpers
│   │   ├── migrations/                                          # Versioned database migrations and schema snapshots
│   │   │   ├── 20261007193340_real_black_widow/                 # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261013073020_supplier_currencies/              # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261013075859_remove_pay_back/                  # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261013173312_miscellaneous_expenses/           # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261013181844_order_creation_date/              # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261013185128_order_value_currency/             # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261013190244_remove_unused_order_fields/       # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261013190520_rename_payment_notes/             # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261013191559_project_notes_and_handling_fees/  # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261014044103_calculation_panel_currencies/     # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261018191751_sgd_currency/                     # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261019044227_last_edited_by/                   # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261019053015_order_manager_access/             # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261019194024_order_form_datalists/             # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261019194623_custom_supplier_details/          # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261019195930_customer_suggestions/             # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261019200228_customer_defaults/                # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261020044950_customer_addresses/               # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261020045927_order_imported_by/                # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261023192841_order_documents/                  # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261024082917_order_last_edited_at/             # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261026050034_cold_shen/                        # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261105155637_supplier_documents/               # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   ├── 20261105171827_order_reference_number/           # Database migration
│   │   │   │   ├── migration.sql                                # SQL applied by this migration
│   │   │   │   └── snapshot.json                                # Drizzle schema after this migration
│   │   │   └── 20261105192514_multiple_supplier_documents/      # Database migration
│   │   │       ├── migration.sql                                # SQL applied by this migration
│   │   │       └── snapshot.json                                # Drizzle schema after this migration
│   │   ├── order-access.test.ts                                 # Tests for canEditOrder
│   │   ├── order-access.ts                                      # Role/order-manager-access edit-permission check
│   │   ├── order-calculations.test.ts                           # Tests for order totals/panel calculations
│   │   ├── order-calculations.ts                                # Order totals and calculation-panel fields
│   │   ├── order-datalists.ts                                   # Server loader for Settings suggestion lists
│   │   ├── order-date.ts                                        # Asia/Dhaka current-date helper for new orders
│   │   ├── order-reference.ts                                   # FCL/FPO/YYYY/NNN reference allocation (advisory lock)
│   │   ├── order-values.ts                                      # Order row serialization/defaults for save
│   │   └── schema.ts                                            # Drizzle table definitions (orders, users, documents, etc.)
│   ├── format-money.ts                                          # Money string formatting/summation helpers
│   ├── use-transient-message.ts                                 # Client hook: short-lived success/error message state
│   ├── user-management/                                         # User provisioning, validation, and invitation emails
│   │   ├── email.ts                                             # Resend invitation/reset email config and sending
│   │   ├── service.test.ts                                      # Tests for user-management service (needs disposable DB)
│   │   ├── service.ts                                           # Invite/edit/remove user transactions
│   │   └── validation.ts                                        # Role labels and managed-user types
│   └── utils.ts                                                 # Re-exports cn()
├── next.config.ts                                               # Next.js config (experimental cpu setting)
├── package-lock.json                                            # Locked npm dependency versions
├── package.json                                                 # Dependencies and npm scripts
├── postcss.config.mjs                                           # PostCSS config (Tailwind plugin)
├── public/                                                      # Static assets (logo, default Next.js icons)
│   ├── file.svg                                                 # File icon
│   ├── globe.svg                                                # Globe icon
│   ├── login-systems.svg                                        # Sign-in illustration
│   ├── logo.svg                                                 # Felix Controls logo
│   ├── next.svg                                                 # Next.js logo
│   ├── vercel.svg                                               # Vercel logo
│   └── window.svg                                               # Window icon
├── scripts/                                                     # Project command-line utilities
│   ├── deploy-cpanel.sh                                         # Fetch, activate, and verify the Namecheap release
│   └── create-user.ts                                           # CLI: provision an initial admin user directly
├── server.js                                                    # Custom production HTTP server entry
├── skills-lock.json                                             # Installed-skill versions/hashes for `npx skills`
└── tsconfig.json                                                # TypeScript compiler config
```

## Architecture notes

- **Production deployment**: GitHub Actions → **Build for Namecheap** runs on pushes to `main` and supports manual runs. Namecheap checks every five minutes and installs the encrypted standalone artifact for the current `main` commit. Use **Update from Remote → Deploy HEAD Commit** in cPanel to deploy a published build immediately.
- **Auth model**: Better Auth (`better_auth.*` tables) owns login/session identity; `public.users` owns the application profile (name, role). The two link by email, not a foreign key — see the `felix-user-access` skill. Roles (`admin`, `order`, `guest`) are always read from the current database profile, never from the client or a cached session.
- **Orders**: money is stored as decimal strings with exact scaled-integer arithmetic (no floats). Built-in suppliers use fixed USD columns; custom suppliers use JSON rows keyed by a stable `rowKey` that survives rename/reorder and is what document attachments reference. See the `felix-orders` skill.
- **Documents**: metadata lives in Postgres (`order_documents`); bytes live on the local filesystem under `.local/documents/orders/<orderId>/<uuid>`, outside `public/`. Uploads/downloads stream through Node.js API routes, not Server Actions, with private/no-store/attachment headers. See the `felix-order-documents` skill.
- **Database**: Drizzle ORM against Postgres. Migrations are generated pairs (`migration.sql` + `snapshot.json`) under `lib/drizzle/migrations/`; schema lives in `lib/drizzle/schema.ts` (app tables) and `lib/drizzle/auth-schema.ts` (Better Auth tables).
- **Styling**: Tailwind CSS v4, CSS-first config via `app/globals.css`, with `cn`/`cva` for conditional classes (see `components/ui/`).

### Environment variable security

- Keep `DATABASE_URL`, `BETTER_AUTH_SECRET`, and `RESEND_API_KEY` server-side. `BETTER_AUTH_URL` and `RESEND_EMAIL` are also currently read only on the server; the browser auth client uses same-origin `/api/auth` endpoints.
- Never prefix credentials with `NEXT_PUBLIC_`, expose them through `next.config.ts` `env`, runtime configuration, or bundler replacements, or serialize them into client props, action responses, HTML, or browser logs. Public variables must contain only intentionally public values.
- Application modules that read secrets must use `import "server-only"`. Keep browser-safe helpers and types separate. Command-line tools can load environment variables directly; do not import those tools into application code. A `"use client"` import must not pull in server implementation; `"use server"` actions are the supported request boundary.
- Keep `.env*` files ignored and outside `public/`. Never print secret values in tool output, reports, logs, or tests; use variable names and redacted findings.
- When changing environment handling or client/server imports, inspect the browser dependency paths and check a fresh production build's browser assets and rendered output for configured secret values. Scan privately and report filenames and variable names only. Server bundles are not browser bundles; finding an environment variable name alone does not establish a leak.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
