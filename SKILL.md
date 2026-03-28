---
name: running-plan-generator
description: Build or update structured 5k and 10k running training plans and the knowledge base behind them. Use when Codex needs to design a 5k/10k training cycle, adapt a plan to fitness, weekly schedule, climate, or injury-risk constraints, extend the running knowledge base with new goals, workouts, or methodologies, or validate whether a proposed running plan is internally consistent.
---

# Running Plan Generator

Use this skill as a selective-disclosure knowledge base, not as a giant prompt dump.

Treat the skill as two layers:

- `runtime core` for ordinary plan generation and validation
- `maintenance artifacts` for improving the skill itself

## Core workflow

### Runtime path

1. Read `references/intake-schema.md` first and decide whether the request supports a `provisional-framework` or a `detailed-plan`.
2. Read `references/routing-rules.md` second and follow its file-selection path.
3. For any new or adjusted plan, always read `references/constraints/load-management.md` and `references/constraints/plan-integrity.md`.
4. Read only the goal, methodology, constraint, and workout-library files required by the current task.
5. For detailed Daniels plans, read `references/plan-patterns/selection-guide.md`, then one matching frequency pattern file, and `references/plan-patterns/variation-and-progression.md`.
6. Read `references/output-spec.md` before drafting a plan.
7. For every generated plan, build the structured artifact first:
   - `provisional-framework` -> framework JSON
   - `detailed-plan` -> validator-friendly plan JSON
8. When the environment allows filesystem writes, save every generated plan to files before the final response:
   - write `plan.json` and `plan.md`
   - bundle them with `node scripts/save-plan.js --plan-json <path> --plan-md <path> --slug <slug>`
   - report the saved bundle path
9. Run `node scripts/check-plan.js <path-to-plan-json>` on that structured artifact when the environment allows it, then finalize the markdown output.

### Maintenance path

1. Use this path only when the task is to improve the skill, review failures, or add new knowledge.
2. Read `references/contribution-rules.md` first.
3. Read `references/sources.md` only when source tracking or provenance needs updating.
4. Read `references/evals/` only when a real interaction is the reason for the update.
5. Promote only the smallest reusable lesson into runtime files; keep raw artifacts out of ordinary generation.

## Non-negotiable rules

- Do not load the whole `references/` tree by default.
- During ordinary plan generation or plan validation, do not load `references/evals/`.
- Do not generate a detailed week-by-week executable plan when hard blockers remain; generate a `provisional-framework` and list the missing inputs instead.
- Do not return a prose-only plan. Every generated plan must have a structured artifact first.
- Every detailed Daniels plan should record `pattern_selection` and cite the pattern family that shaped weekly composition.
- Separate `evidence-backed principles` from `skill defaults / heuristics`.
- Separate `current training anchors` from `aspirational goal pace`. Do not silently train at goal `T/I/R` paces before an explicit checkpoint or retest rule exists.
- When data are stale or missing, prefer zone, effort, and workload guidance over rigid pace claims.
- If the output mentions heat or humidity adjustments, read `references/constraints/heat-adjustment.md`.
- If the output uses `M` pace, read `references/methodologies/daniels.md` and `references/workout-library/easy-and-long.md`.
- Mark optional sessions explicitly and do not quietly count them as mandatory weekly volume.
- When the request is to generate a plan, explain assumptions that were necessary because intake data were missing.
- When claiming that a validator or audit step was performed, say whether it was actually run and whether it was self-review or independent review.
- When the request is to add new knowledge, store it in the smallest relevant file rather than inflating `SKILL.md`.

## Default methodology choice

- Default to Daniels-style 5k/10k planning unless the user explicitly asks for another approach.
- If the user asks for a new training philosophy, add a new file under `references/methodologies/` and update `references/routing-rules.md`.

## Validation

- For every generated plan, create a JSON artifact in the schema defined by `references/output-spec.md`, then run:

```powershell
node scripts/check-plan.js <path-to-plan-json>
```

- Use validator output as an integrity gate for arithmetic, optional-session handling, and pace-anchor discipline.
- If the environment prevents writing or validating a file, still return the JSON artifact and say `validator not run`.

## Persistence

- Default output bundle root: `generated-plans/`
- Preferred bundle files:
  - `plan.json`
  - `plan.md`
  - `manifest.json`
  - `validator.txt`
- Preferred bundling command:

```powershell
node scripts/save-plan.js --plan-json <path-to-plan-json> --plan-md <path-to-plan-md> --slug <slug>
```

## File guide

### Runtime core

- Intake and task routing:
  - `references/intake-schema.md`
  - `references/routing-rules.md`
  - `references/output-spec.md`
- Operational guardrails:
  - `references/constraints/plan-integrity.md`
- Current goals:
  - `references/goals/5k-sub20.md`
  - `references/goals/10k-sub40.md`
- Current methodology:
  - `references/methodologies/daniels.md`
- Constraints:
  - `references/constraints/load-management.md`
  - `references/constraints/heat-adjustment.md`
- Plan patterns:
  - `references/plan-patterns/selection-guide.md`
  - `references/plan-patterns/daniels-3day.md`
  - `references/plan-patterns/daniels-4day.md`
  - `references/plan-patterns/daniels-5day.md`
  - `references/plan-patterns/daniels-q123-high-frequency.md`
  - `references/plan-patterns/variation-and-progression.md`
- Workout cards:
  - `references/workout-library/easy-and-long.md`
  - `references/workout-library/threshold.md`
  - `references/workout-library/interval-and-repetition.md`
- Conditional local pattern reference:
  - `references/local-project-sources/丹尼尔斯5_10km训练计划与课表.md`
  - Read only when a Daniels 5k/10k plan needs concrete weekly-pattern variation, Q1/Q2/Q3 structure, or phase-specific sample schedules.

### Maintenance-only materials

- `references/contribution-rules.md`
- `references/sources.md`
- `references/evals/`

Do not load maintenance-only materials for ordinary plan generation unless the task is explicitly about improving the skill.
When filesystem writes are available, do not stop at in-chat output only; save the generated plan bundle under `generated-plans/` and report the path.
