# Project: rcrdk.dev

Commands, folders, and coding conventions are in `CLAUDE.md`. This file has the context behind them.

## Purpose

Public personal site: portfolio, work history, and skills, plus a small game with hidden tasks. Readers are recruiters, teams, search engines, and AI assistants.

## Stack

- **Tests**: none configured. Skip test steps in the shared rules until a runner is added
- **Deploy**: Vercel. A commit message with `[skip ci]` skips the deploy
- **Integrations**: Last.fm for recently played tracks, Umami for analytics
- **GitHub account**: `rcrdk`

## Architecture

- All content is in the repository: `src/data/` for projects, skills, and game tasks; `src/i18n/messages/` for texts.
- `src/proxy.ts` picks the language and tells search engines not to index `/projects/<slug>` and `/project/<slug>`.
- `src/app/api/last-fm` and `src/app/api/send` call Last.fm and Umami, so the Last.fm key stays on the server.
- The content security policy is in `next.config.mjs`. A new outside script or request needs a change there.

## Conventions

- Every text exists in English and Brazilian Portuguese. Change both in the same commit.
- English is the default language and has no prefix. Portuguese is under `/pt-br`.
- The same facts appear in the messages, `src/data/`, `src/config/json-ld.ts`, `public/llms.txt`, and `README.md`. Update all of them together.
- Never invent facts, numbers, job titles, or dates. Ask when something is missing.

## Domain terms

- **Game**: easter eggs on the site. Finding one completes a task and gives points.
- **Game task**: an item in `src/data/game-tasks.ts`. Visitors have its id saved in the browser, so renaming an id loses their progress.

## Quality mode

**Lean** (inferred): no accounts, payments, or visitor data stored on a server.

## Security review

Default.

## Local services

- **Services**: only the web app
- **Ports**: 3000
- **Start**: `pnpm dev`
- **Check**: http://localhost:3000 and http://localhost:3000/pt-br

## Verification

- **Staging**: a Vercel preview for each pull request. It needs a Vercel login
- **Production, read-only**: https://rcrdk.dev
- **Logs and metrics**: Vercel and Umami
- **Claude must not access**: `.env` files
