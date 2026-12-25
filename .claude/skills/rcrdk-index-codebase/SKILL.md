---
name: rcrdk-index-codebase
description: Indexes the project in the Codebase Memory MCP and keeps the index out of git. Use when setting up code search, or after large changes.
disable-model-invocation: true
allowed-tools: Bash, Read, Edit, Glob, Grep
---

# Index codebase

When this command runs, index or reindex the **current project** into the [Codebase Memory MCP](https://github.com/DeusData/codebase-memory-mcp) knowledge graph so agents can query architecture, symbols, and dependencies before reading files.

Do **not** commit unless the user explicitly asks. Do **not** push.

## Step 1 — Verify MCP is configured (required first)

Before indexing, confirm the Codebase Memory MCP is available. **Do not skip this step.**

### A) Look for the tools

Check that the server's tools are available in this session: at least `index_repository`, `index_status`, and `list_projects`. The server may be named `codebase-memory` or `codebase-memory-mcp`. If the tools are missing or the server reports an error, go to [MCP not configured](#mcp-not-configured--stop-here).

### B) Check the configuration

Look for the server in the project's `.mcp.json`, or run `claude mcp list`. If it is configured but the tools are missing, the session needs a restart or the server needs approval in `/mcp`.

### C) Smoke test (when probe succeeds)

Call `list_projects` with empty arguments. If the call errors with connection/auth failures → [MCP not configured](#mcp-not-configured--stop-here).

## MCP not configured — stop here

Do not index. Tell the user the server is missing, and offer to add it to the project's `.mcp.json` from [templates/mcp.json](templates/mcp.json). Merge it with existing servers, and write only after the user agrees.

Then the user must restart Claude Code, approve the server, and start `/rcrdk-index-codebase` again. Installation help: https://github.com/DeusData/codebase-memory-mcp#installation

## Step 2 — Resolve repository path

1. Use the workspace / git repository root (prefer `git rev-parse --show-toplevel` when inside a git repo).
2. Pass an **absolute** path to `index_repository.repo_path`.

## Step 3 — Gitignore the index folder (required before indexing)

Codebase Memory MCP writes local artifacts under **`.codebase-memory/`** at the repo root (e.g. `graph.db.zst` when `persistence: true`). This folder must **never** be committed.

**Do not proceed to Step 4 until this step is complete.**

1. Read `.gitignore` at the repo root (create the file if missing).
2. If `.codebase-memory/` is **not** already ignored (check for `.codebase-memory/` or `.codebase-memory` entries), **append**:

   ```gitignore
   # Codebase Memory MCP (local index — see /rcrdk-index-codebase)
   .codebase-memory/
   ```

3. If `.codebase-memory/` already exists and is **tracked** by git, untrack it without deleting local files:

   ```bash
   git rm -r --cached .codebase-memory 2>/dev/null || true
   ```

4. Do **not** stage or commit `.gitignore` unless the user explicitly asked to commit in this invocation. Mention the change in the Step 5 summary.

**Hard rule:** never add `.codebase-memory/` or its contents to the repository — local cache only, unless the user explicitly overrides this in the same turn.

## Step 4 — Index or reindex

1. Optionally call `index_status` with `project` set to the repo folder name (basename of `repo_path`) to report current state.
2. Call **`index_repository`**:
   - `repo_path`: absolute path from Step 2
   - `mode`: `full` (default) — use `moderate` or `fast` only if the user asks or the repo is extremely large and timing matters
   - `persistence`: `false` unless the user explicitly wants a team-shared artifact under `.codebase-memory/` (folder stays gitignored either way)
3. Reindexing uses the same call — `index_repository` refreshes an existing graph.

## Step 5 — Verify and summarize

1. Call `index_status` again (or `list_projects`) to confirm the project appears.
2. Reply briefly:

```markdown
## Codebase indexed

- **Project**: <name>
- **Path**: <absolute repo_path>
- **Mode**: full
- **MCP**: codebase-memory-mcp ✓
- **Index folder**: `.codebase-memory/` (local only)
- **.gitignore**: `.codebase-memory/` <added | already present | untracked from git index>

Agents should query Codebase Memory before broad filesystem search (see the core rules).
```

If indexing fails, include the MCP error text and link to https://github.com/DeusData/codebase-memory-mcp#installation for troubleshooting.

## Hard boundaries

1. Do not call `index_repository` until `.codebase-memory/` is in `.gitignore` (Step 3).
2. Do not commit or push unless the user explicitly asks.
3. Do not commit `.codebase-memory/` contents — only `.gitignore` may be committed when asked.
4. Do not modify `.mcp.json` without the user's agreement.
