---
name: rcrdk-update-agent-kit
description: Installs or updates agent-kit in this project and keeps local edits. Use when a new kit version is available.
disable-model-invocation: true
argument-hint: "[path to the agent-kit clone]"
---

# Update agent-kit

Install or update [agent-kit](https://github.com/rcrdk/agent-kit) in this project. Local edits are kept.

1. Find the kit clone: use the path in `$ARGUMENTS`, or look for a sibling folder named `agent-kit`. If it is not found, ask the user. Do not clone it without asking.
2. Run `git -C <kit> status -sb`. Mention uncommitted changes or a branch other than `main`. Ask before pulling.
3. Preview from the project root:

   ```bash
   node <kit>/scripts/install.mjs . --dry-run
   ```

4. Show what would be added, updated, or removed, and every conflict. Wait for approval.
5. Run the same command without `--dry-run`.
6. For each conflict, show the difference between the project's file and the kit's file, and ask which to keep. Then run the installer again with `--force <path>` for the kit's version, or `--keep <path>` for the project's version, merged or not. Paths are relative to `.claude/`.

If the installer stops because of symlinks, the project uses the old layout. Show its message and the cleanup steps, and ask before removing anything. Files that exist only in the project's `agents/` folder must be moved first.

Do not commit. Tell the user to restart the session so new rules and hooks load, and suggest `/rcrdk-setup-project` if `.claude/rules/project.md` is missing.
