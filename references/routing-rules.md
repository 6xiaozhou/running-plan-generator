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
- one goal file
- one methodology file

Conditionally read:

- `constraints/load-management.md` for all plans
- `constraints/heat-adjustment.md` if heat, humidity, or summer training matters
- workout-library files matching the phases you are about to use

### For `adjust-existing-plan`

Always read:

- `intake-schema.md`
- `output-spec.md`
- `constraints/load-management.md`

Then load only the goal and methodology files needed to preserve the plan's intent.

### For `extend-knowledge-base`

Always read:

- `contribution-rules.md`
- `sources.md`

Then add only the smallest missing unit:

- new goal file
- new methodology file
- new constraint file
- new workout card in an existing workout-library file

### For `validate-plan`

Always read:

- `output-spec.md`
- `constraints/load-management.md`

Then run:

```powershell
node scripts/check-plan.js <path-to-plan-json>
```

## Goal file map

- `5k sub-20` -> `goals/5k-sub20.md`
- `10k sub-40` -> `goals/10k-sub40.md`

If a new goal is requested and no goal file exists, create one before expanding general rules.

## Methodology file map

- Default 5k/10k structured planning -> `methodologies/daniels.md`

## Constraint trigger map

- Recent mileage instability -> `constraints/load-management.md`
- Heat, humidity, summer block, pace distortion -> `constraints/heat-adjustment.md`

## Workout-library trigger map

- Easy days, long runs, strides -> `workout-library/easy-and-long.md`
- Threshold work, cruise intervals -> `workout-library/threshold.md`
- VO2max, repetition, mixed speed work -> `workout-library/interval-and-repetition.md`

## Progressive-disclosure guardrail

Do not read a file just because it exists.

Good:

- 5k summer plan -> goal file + Daniels + load management + heat + easy/threshold/interval cards

Bad:

- Loading every goal, every methodology, and the whole workout library before you know the athlete's task
