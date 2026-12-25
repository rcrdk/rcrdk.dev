---
name: rcrdk-plan-task
description: Breaks work into ordered steps with files, checks, and a handoff, without writing code. Use when a task has several steps, is risky or unclear in order, or the user asks for a plan.
---

# Plan a task

Turn a request into ordered steps that someone else could follow. **Do not write code.**

## Before planning

1. Read the code and docs involved. Do not ask what they already answer.
2. Take the mode (Strict or Lean) and any security exceptions from `.claude/rules/project.md`. Without it, use Lean for small tasks.
3. If the requirement is vague, run `/rcrdk-clarify-requirements` first. If the structure is undecided, run `/rcrdk-design-architecture`. If the question is whether to build it at all, run `/rcrdk-prioritize-product`.
4. If a step would add custom code or a library for something the browser may do natively, such as a dialog, tooltip, form control, or animation, run a search with `/rcrdk-modern-web` first. The answer can change the steps. For other HTML, CSS, or browser work, only suggest it in the handoff.

## Steps

- Each step gives one result that can be checked on its own. Join steps that only make sense together.
- Name the exact files to create or change.
- Give each step a check: a command and the expected result, or something visible.
- Put risky and unblocking work first, and tests with the code they cover.
- Write down decisions someone could get wrong: names, values, limits. Leave out what is obvious.
- No placeholders such as "handle edge cases". Name the cases.

## Output

```markdown
## Plan: [task]

**Goal**: [result]
**Mode**: Strict | Lean — [reason]
**Out of scope**: [what this does not do]

### Steps
- [ ] 1. [action] — `path/to/file` — check: [how to know it worked]

### Handoff
- [ ] `/rcrdk-modern-web` — [HTML, CSS, or browser work only: guide ids found, or terms to search]
- [ ] `/rcrdk-implement`
- [ ] `/rcrdk-find-root-cause` — [when]
- [ ] `/rcrdk-write-tests` — [Strict: yes, unless waived with a reason]
- [ ] `/rcrdk-review-code`
- [ ] `/rcrdk-review-security` — [required, or "N/A: does not touch a sensitive surface"]
- [ ] `/rcrdk-refactor-code` — [optional, after tests pass]

### Risks
- [risk] — [what to do about it]
```

Always include the security line; never leave it implied.

Adapt the handoff to the work:

| Work | Main skill |
| --- | --- |
| CI/CD, environments, rollout | `/rcrdk-manage-deployment`, then `/rcrdk-review-code` |
| Data pipelines, warehouse | `/rcrdk-model-data`, with data tests |
| Production reliability | `/rcrdk-monitor-production`, then `/rcrdk-find-root-cause` if code is suspected |

For mixed work, write one handoff for each kind.

## Check the plan

Before showing it: does every requirement have a step? Does every step have a check? Do names match between steps? Then wait for approval.
