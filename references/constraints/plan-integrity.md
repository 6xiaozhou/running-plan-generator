# Constraint Set: Plan Integrity

Use this file for all new plans, adjusted plans, and audits.

## Why this file exists

This file captures recurring failure modes seen in real OpenClaw usage stored under `../evals/openclaw-2026-03-28/`.

Treat these as product guardrails, not exercise-physiology claims.

## Intake gate

- If any hard blocker from `intake-schema.md` is missing, output a `provisional-framework` instead of a detailed week-by-week plan.
- Do not silently assume training days, injury status, or weekday time budget.
- Every assumption should be listed explicitly.

## Pace-anchor discipline

- Anchor day-to-day training to current ability, not to aspirational goal pace.
- Goal pace may appear only as:
  - the stated race goal
  - a late-cycle rehearsal
  - post-checkpoint work after an explicit retest or unlock condition
- If goal pace appears in training sessions, define:
  - the unlock week
  - the unlock condition
  - the fallback if the checkpoint is missed

## Arithmetic discipline

- Build a structured draft before polished prose.
- Every generated plan needs a structured artifact, even when the output mode is `provisional-framework`.
- Every week needs one counted weekly total.
- Optional sessions must declare `is_optional` and whether they count toward weekly total.
- Quality sessions should declare `quality_km` when that helps cap checks.
- If warmup, cooldown, recovery, and quality components are all present, their sum must not exceed total session distance.
- Do not let prose totals drift away from structured totals.
- Do not let a framework-only answer fall back to prose-only planning.

## Quality-load interpretation

- Default to at most two quality exposures per week in most recreational 5k/10k plans.
- Long runs with meaningful `M`, `T`, or race-specific blocks count as quality exposure.
- Do not pair a large mileage jump with a new major quality dose unless there is a strong reason.
- Preserve Daniels / V.O2 `I` and `R` caps using quality kilometers, not whole session distance.

## Audit integrity

- Do not claim a source, constraint, or weather rule unless the relevant file was actually loaded.
- If no validator was run, say `validator not run`.
- If the audit is self-review rather than independent review, say so explicitly.

## Source notes

Product-learning evidence:

- `../evals/openclaw-2026-03-28/plan.md`
- `../evals/openclaw-2026-03-28/audit.md`
