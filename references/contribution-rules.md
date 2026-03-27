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

## Source hygiene

Every new knowledge unit must distinguish:

- `Evidence-backed principle`
- `Skill default / house rule`

This prevents the assistant from presenting house rules as universal truth.

## Good extension examples

- Add `goals/half-marathon-finish.md`
- Add a new threshold workout card to `workout-library/threshold.md`
- Add `methodologies/polarized.md`

## Bad extension examples

- Add a giant mixed note containing goals, workouts, and philosophy in one file
- Copy a full article into the knowledge base
- Add a new file without updating routing when routing should change
