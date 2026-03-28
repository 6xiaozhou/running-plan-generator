# Contribution Rules

Use this file when adding new knowledge to the skill.

## General rule

Add knowledge as the smallest reusable unit.

Do not stuff new material into `SKILL.md` unless it changes the workflow.

## Adding a new goal

Create a file under `references/goals/`.

Each goal file must include:

- Goal name
- Suitable athlete profile
- Primary performance needs
- Default cycle lengths
- Phase priorities
- Weekly structure defaults
- Common failure modes
- Source notes:
  - external evidence
  - local skill defaults

Then update `references/routing-rules.md`.

## Adding a new methodology

Create a file under `references/methodologies/`.

Each methodology file must include:

- Core philosophy
- Session types
- Recommended weekly structure
- When to choose it instead of Daniels
- What evidence supports it
- What remains a skill default

Then update `references/routing-rules.md`.

## Adding a new workout

Prefer updating an existing workout-library file unless a new category is truly needed.

Each workout card must include:

- Name
- Type
- Best phase
- Best goals
- Prerequisites
- Structure
- Load level
- Adjustment or substitution rule
- Source notes

## Adding a new plan-pattern file

Create a file under `references/plan-patterns/`.

Each plan-pattern file should include:

- Pattern id
- Best-fit athlete and goal
- Training frequency
- Phase
- Weekly shape or slot order
- Preferred workout-card mapping
- Progression or next-pattern note
- Source notes

Use plan-pattern files for week-level composition, not for generic theory.

## Source hygiene

Every new knowledge unit must distinguish:

- `Evidence-backed principle`
- `Skill default / house rule`

This prevents the assistant from presenting house rules as universal truth.

## Good extension examples

- Add `goals/half-marathon-finish.md`
- Add a new threshold workout card to `workout-library/threshold.md`
- Add `methodologies/polarized.md`
- Add `plan-patterns/daniels-5day.md`

## Bad extension examples

- Add a giant mixed note containing goals, workouts, and philosophy in one file
- Copy a full article into the knowledge base
- Add a new file without updating routing when routing should change
- Put detailed weekly-pattern knowledge only inside a goal file when it should be reusable across goals

## Adding product-learning artifacts

When a real interaction reveals a failure mode:

- copy the raw artifact into `references/evals/<date-slug>/` using portable file names
- encode the derived lesson in the smallest operational file
- update `sources.md` if that artifact materially changed the skill
- do not copy the entire postmortem into `SKILL.md`

## Promoting lessons into runtime rules

Promote a lesson from `references/evals/` into runtime guidance only when at least one of these is true:

- it is a recurring failure mode
- it is severe enough that one occurrence is already product-critical
- it can be expressed as a concise operational rule
- it can be checked by a validator or route guard

If a lesson is too anecdotal, too long, or too specific to one interaction, keep it in `references/evals/` and do not promote it into runtime files.

When promoting a lesson:

- prefer a small change to `routing-rules.md`, `intake-schema.md`, `output-spec.md`, or a validator script
- avoid adding narrative case studies to runtime files
- keep raw artifacts maintenance-only
