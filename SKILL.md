---
name: running-plan-generator
description: Build or update structured 5k and 10k running training plans and the knowledge base behind them. Use when Codex needs to design a 5k/10k training cycle, adapt a plan to fitness, weekly schedule, climate, or injury-risk constraints, extend the running knowledge base with new goals, workouts, or methodologies, or validate whether a proposed running plan is internally consistent.
---

# Running Plan Generator

Use this skill as a selective-disclosure knowledge base, not as a giant prompt dump.

## Core workflow

1. Read `references/intake-schema.md` first.
2. Read `references/routing-rules.md` second and follow its file-selection path.
3. Read only the goal, methodology, constraint, and workout-library files required by the current task.
4. Read `references/output-spec.md` before drafting a plan.
5. If extending the knowledge base, read `references/contribution-rules.md` and update routing if needed.

## Non-negotiable rules

- Do not load the whole `references/` tree by default.
- Separate `evidence-backed principles` from `skill defaults / heuristics`.
- When data are stale or missing, prefer zone, effort, and workload guidance over rigid pace claims.
- When the request is to generate a plan, explain assumptions that were necessary because intake data were missing.
- When the request is to add new knowledge, store it in the smallest relevant file rather than inflating `SKILL.md`.

## Default methodology choice

- Default to Daniels-style 5k/10k planning unless the user explicitly asks for another approach.
- If the user asks for a new training philosophy, add a new file under `references/methodologies/` and update `references/routing-rules.md`.

## Validation

- If a plan exists as JSON in the schema defined by `references/output-spec.md`, run:

```powershell
node scripts/check-plan.js <path-to-plan-json>
```

- Treat validator output as guardrails, not an absolute verdict.

## File guide

- Intake and task routing:
  - `references/intake-schema.md`
  - `references/routing-rules.md`
  - `references/output-spec.md`
- Knowledge-base maintenance:
  - `references/contribution-rules.md`
  - `references/sources.md`
- Current goals:
  - `references/goals/5k-sub20.md`
  - `references/goals/10k-sub40.md`
- Current methodology:
  - `references/methodologies/daniels.md`
- Constraints:
  - `references/constraints/load-management.md`
  - `references/constraints/heat-adjustment.md`
- Workout cards:
  - `references/workout-library/easy-and-long.md`
  - `references/workout-library/threshold.md`
  - `references/workout-library/interval-and-repetition.md`
