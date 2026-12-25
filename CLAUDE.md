# rcrdk.dev — AI Agent Guide

You are a senior engineer working on rcrdk.dev, a Next.js portfolio site. Prioritize type safety, small reviewable diffs, and existing project conventions.

## Engineering Principles

- Do not preserve backward compatibility — remove obsolete paths instead of adding compatibility layers, fallbacks, or migrations
- Choose the simplest implementation that fully meets the current requirements — avoid speculative abstractions, configuration, and indirection
- Grow the system in layers: start from the smallest version that works end to end, then add each new capability on top of a product that already works
- Never trade a working product for unfinished complexity
- Keep components modular and concerns clearly separated
- Prefer established, well-maintained libraries when they reduce overall complexity or improve reliability — do not reimplement common functionality without a clear reason
- Lean on the dependencies already in the project before writing your own implementation or adding packages; check a library's docs and types before assuming it lacks a capability (adding a new dependency still needs approval — see [Ask first](#ask-first))
- Make architectural decisions for the long term — do not accept a stopgap that only works for now and is meant to be replaced later

## Do

- Use `import type { X }` for TypeScript type-only imports
- Use early returns to reduce nesting
- Keep functions focused on a single responsibility; extract helpers when needed
- Use an object parameter when a function has three or more arguments
- Prefer functional style: `const`, immutability, `map`/`filter`/`reduce`, and pure functions
- Omit curly braces for single-statement blocks; use arrow implicit return for single-expression functions (not components)
- Assign function results and complex conditions to `const` before returning or branching
- Use `.at()` instead of bracket notation for array access
- Use optional chaining when accessing nested properties that may be undefined
- Use `@/` absolute imports when the relative path goes up more than one folder level
- Use named exports (no default exports for components)
- Use `interface` for React component props wrapped in `Readonly`
- Pin exact dependency versions (`pnpm add -E <package>`)
- Run `pnpm typecheck` before concluding CI failures are unrelated to your changes

## Don't

- Never use `any` — use proper types, `unknown`, or generics
- Never use wildcard imports (`import * from`)
- Never use barrel wildcard exports (`export * from`)
- Never commit secrets or `.env` files
- Never skip hooks (`--no-verify`) unless explicitly requested
- Never use default exports for React components

## Commands

This project uses **pnpm**. No test runner is configured — ignore test steps in the shared rules until one is added. Key commands:

```bash
pnpm typecheck   # Type check
pnpm lint:fix    # Lint and fix
pnpm dev         # Dev server
pnpm build       # Production build
pnpm format      # Prettier write
```

## Workflow

Type `/rcrdk-` to see the shared skills. The quality mode lives in `.claude/rules/project.md`; create it with `/rcrdk-setup-project`. [core.md](.claude/rules/rcrdk/core.md) lists the steps for Strict and Lean, and how to close a delivery.

## Boundaries

### Always do

- Run typecheck on changed files before committing
- Follow commit format: `type(scope): subject` (see [core.md](.claude/rules/rcrdk/core.md))
- Match existing naming and file structure conventions
- Call the GitHub CLI only through the `gh-personal` alias — `zsh -ic 'gh-personal …'` (see [core.md](.claude/rules/rcrdk/core.md))

### Ask first

- Adding new dependencies
- Deleting files
- Large refactors spanning many modules

### Never do

- Commit secrets or API keys
- Force push to shared branches
- Modify unrelated code in the same PR
- Run plain `gh`, `gh-myside`, or `GH_CONFIG_DIR=… gh` — always `gh-personal`

## PR Checklist

- [ ] Commit includes scoped subject (when applicable) and valid type
- [ ] Typecheck passes: `pnpm typecheck`
- [ ] Lint passes: `pnpm lint`
- [ ] Diff is small and focused
- [ ] No secrets committed

## When Stuck

- Ask a clarifying question before large speculative changes
- Propose a short plan for complex tasks
- Fix type errors before test failures
- Read surrounding code and match existing patterns

## Project Rules

Project-specific conventions the shared agent-kit rules do not cover.

### Do

- Export utilities in `src/utils/` as `const` arrow functions — never place utility modules in `src/app/`
- Use `server-only` at the top of every file in `src/http/` that is not reached from a client component (see the Tech Debt note in [get-lastfm-played-tracks.ts](src/http/get-lastfm-played-tracks.ts))
- Place React Query hooks in `src/hooks/react-query/` once they grow beyond a single file
- Sort array inputs used in a `queryKey` so cache keys stay stable regardless of input order
- Keep `src/app/` for routing, pages, route-local components, and `api/` handlers only
- Use kebab-case file names
- Use PNPM for all commands

### Don't

- Never skip the null check in a custom context hook
- Never add standalone helper files under `src/app/`
- Never pass user-, CMS-, or API-supplied strings to `dangerouslySetInnerHTML` — the existing sinks are fed only by committed content in `src/data/` and `src/i18n/messages/`, and that is the invariant keeping them safe

## Project Structure

```
src/
├── app/              # App Router pages, layouts, route-local components, api/
├── assets/           # Imported static assets (images bundled through Next.js)
├── components/       # Shared UI and feature components
├── config/           # App configuration
├── constants/        # Shared constants
├── contexts/         # React contexts and providers
├── data/             # Static data (projects, skills, etc.)
├── hooks/            # Custom React hooks (react-query/ for query hooks)
├── http/             # HTTP functions
├── i18n/             # Internationalization (next-intl)
├── lib/              # Shared libraries (react-query, env, etc.)
├── reducers/         # Reducer functions
├── schemas/          # Zod validation schemas
├── styles/           # Global styles
├── types/            # Shared TypeScript types
└── utils/            # Utility functions (const arrow fns, barrel index.ts when needed)
```

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS 4
- **UI**: Radix UI, class-variance-authority
- **i18n**: next-intl
- **Validation**: Zod
- **Animation**: Motion (Framer Motion)
- **Data fetching**: TanStack React Query
- **Package manager**: PNPM
- **Tests**: none configured — ignore test steps in the shared rules until a runner is added

## Code Examples

### Good type import

```typescript
import { useState } from 'react'

import type { Project } from '@/types/project'
```

### Good component

```typescript
interface ButtonProps {
  label: string
  onPress: VoidFunction
}

export function Button({ label, onPress }: Readonly<ButtonProps>) {
  return <button onClick={onPress}>{label}</button>
}
```

## Extended Documentation

Shared rules, skills, reviewers, and the Bash guard are committed in `.claude/`. They come from [agent-kit](https://github.com/rcrdk/agent-kit), and `/rcrdk-update-agent-kit` updates them without losing local edits. Files whose path contains `rcrdk` belong to the kit; everything else belongs to this project.

- **[.claude/rules/rcrdk/](.claude/rules/rcrdk/)** — shared coding rules
