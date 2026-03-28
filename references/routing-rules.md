# Routing Rules

Use this file to decide which knowledge files to load.

## Task classification

Classify the request into one primary mode:

1. `new-plan`
2. `adjust-existing-plan`
3. `extend-knowledge-base`
4. `validate-plan`

## File selection path

### For `new-plan`

Always read:

- `intake-schema.md`
- `output-spec.md`
- `constraints/load-management.md`
- `constraints/plan-integrity.md`
- one goal file
- one methodology file

Conditionally read:

- `constraints/heat-adjustment.md` if heat, humidity, or summer training matters
- `plan-patterns/selection-guide.md` for detailed Daniels plans
- one frequency-matched file from `plan-patterns/`
- `plan-patterns/variation-and-progression.md` for detailed Daniels plans
- workout-library files matching the phases you are about to use
- `local-project-sources/丹尼尔斯5_10km训练计划与课表.md` if a Daniels 5k/10k plan needs concrete phase templates, Q1/Q2/Q3 weekly structure, or more session variation than the core workout cards provide

Do not read:

- `sources.md`
- `references/evals/`

### For `adjust-existing-plan`

Always read:

- `intake-schema.md`
- `output-spec.md`
- `constraints/load-management.md`
- `constraints/plan-integrity.md`

Then load only the goal and methodology files needed to preserve the plan's intent.

Conditionally read:

- `plan-patterns/selection-guide.md` for detailed Daniels adjustments
- one frequency-matched file from `plan-patterns/`
- `plan-patterns/variation-and-progression.md` if weekly composition or anti-repeat behavior needs refinement
- `local-project-sources/丹尼尔斯5_10km训练计划与课表.md` if the adjustment needs a more Daniels-like weekly template, phase-specific restructuring, or richer non-repetitive session rotation

Do not read:

- `sources.md`
- `references/evals/`

### For `extend-knowledge-base`

Always read:

- `contribution-rules.md`

Then add only the smallest missing unit:

- new goal file
- new methodology file
- new constraint file
- new workout card in an existing workout-library file

Conditionally read:

- `sources.md` when provenance, external evidence, or internal artifact tracking needs updating
- `references/evals/<date-slug>/...` only when a real interaction is the reason for the change

If the change is based on real usage:

- copy the raw artifact into `references/evals/<date-slug>/`
- encode the derived lesson in the smallest operational file
- update `sources.md` if the artifact materially shaped the skill

### For `validate-plan`

Always read:

- `output-spec.md`
- `constraints/load-management.md`
- `constraints/plan-integrity.md`

Then run:

```powershell
node scripts/check-plan.js <path-to-plan-json>
```

Do not read:

- `sources.md`
- `references/evals/`

## Goal file map

- `5k sub-20` -> `goals/5k-sub20.md`
- `10k sub-40` -> `goals/10k-sub40.md`

If a new goal is requested and no goal file exists, create one before expanding general rules.

## Methodology file map

- Default 5k/10k structured planning -> `methodologies/daniels.md`
- Daniels concrete 5k/10k schedule reference -> `local-project-sources/丹尼尔斯5_10km训练计划与课表.md`

## Constraint trigger map

- Recent mileage instability -> `constraints/load-management.md`
- Arithmetic consistency, optional-day semantics, pace-anchor discipline, audit wording -> `constraints/plan-integrity.md`
- Heat, humidity, summer block, pace distortion -> `constraints/heat-adjustment.md`

## Workout-library trigger map

- Easy days, long runs, strides -> `workout-library/easy-and-long.md`
- Threshold work, cruise intervals -> `workout-library/threshold.md`
- VO2max, repetition, mixed speed work -> `workout-library/interval-and-repetition.md`

## Plan-pattern trigger map

- `3 days/week` -> `plan-patterns/daniels-3day.md`
- `4 days/week` -> `plan-patterns/daniels-4day.md`
- `5 days/week` -> `plan-patterns/daniels-5day.md`
- `6+ days/week` or explicit `Q1/Q2/Q3` structure -> `plan-patterns/daniels-q123-high-frequency.md`
- Any detailed Daniels weekly plan -> `plan-patterns/variation-and-progression.md`

## Explicit route guards

- If the output uses `M` pace, read both `methodologies/daniels.md` and `workout-library/easy-and-long.md`.
- If the output includes heat, humidity, or summer pace-adjustment language, read `constraints/heat-adjustment.md`.
- If the output includes goal training paces before race week, define a retest or unlock rule in the structured output.
- If the output is a detailed Daniels plan, load a matching plan-pattern file before finalizing week structure.
- If the output is becoming mechanically repetitive, or needs Q1/Q2/Q3 weekly structure, read `local-project-sources/丹尼尔斯5_10km训练计划与课表.md` before finalizing the weekly pattern.
- If refining the skill from a real interaction, treat `references/evals/` as debug material only; do not load it for ordinary plan generation.

## Runtime allowlist mindset

For ordinary generation, think in this order:

1. intake
2. one goal
3. one methodology
4. one matching plan-pattern family for detailed Daniels plans
5. only the constraints triggered by the athlete
6. only the workout cards needed for the chosen phase mix

If a file does not clearly help the current plan decision, skip it.

## Progressive-disclosure guardrail

Do not read a file just because it exists.

Good:

- 5k summer plan -> goal file + Daniels + load management + heat + easy/threshold/interval cards

Bad:

- Loading every goal, every methodology, and the whole workout library before you know the athlete's task
