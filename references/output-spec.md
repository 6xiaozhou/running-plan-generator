# Output Spec

Use this structure when generating a plan.

## Default response contract

For every generated plan, produce two artifacts in this order:

1. `Structured Artifact`
2. `Human Plan`

If the environment supports files, save:

- `plan.json`
- `plan.md`
- `manifest.json`
- `validator.txt`

If the environment does not support separate files, include the JSON in a fenced code block before the human-readable markdown and say that file persistence was skipped.

## Plan modes

- `provisional-framework`
  - Use when hard blockers remain.
  - Provide a structured framework object plus phase logic, weekly pattern, and missing inputs.
- `detailed-plan`
  - Use when hard blockers are resolved.
  - Provide a validator-friendly JSON object plus a complete weekly schedule.

## Markdown output

Prefer this section order:

1. `Athlete Summary`
2. `Input Completeness`
3. `Assumptions`
4. `Pace Strategy`
5. `Planning Logic`
6. `Phase Breakdown`
7. `Weekly Plan`
8. `Monitoring and Adjustment Rules`
9. `Validation Notes`

## Required content

Every generated plan should include:

- Plan mode: `provisional-framework` or `detailed-plan`
- Goal and time horizon
- Current starting point
- Weekly training frequency
- Input gaps that still matter
- Current pace anchor and how it relates to any aspirational goal pace
- Phase intent
- Pattern family and pattern IDs when the plan uses Daniels pattern files
- Session structure by day
- Zone / effort guidance
- Explicit optional-session labeling when optional work exists
- A short note on what to change if fatigue, heat, or missed training appears
- A note saying whether a machine validator was run

## Structured artifact rule

- `provisional-framework` responses must include a framework JSON object.
- `detailed-plan` responses must include a detailed-plan JSON object.
- Do not emit markdown-only planning output.

## Default file-output bundle

When filesystem writes are available, save every generated plan under:

```text
generated-plans/<timestamp>-<slug>/
```

Required bundle contents:

- `plan.json`
- `plan.md`
- `manifest.json`
- `validator.txt`

Bundling command:

```powershell
node scripts/save-plan.js --plan-json <path-to-plan-json> --plan-md <path-to-plan-md> --slug <slug>
```

## JSON schema for provisional-framework

Use this when hard blockers remain.

```json
{
  "plan_mode": "provisional-framework",
  "goal": {
    "distance": "5k",
    "target": "sub-20",
    "goal_date": null
  },
  "athlete": {
    "current_weekly_km": 42,
    "available_days_per_week": null,
    "injury_status": "unknown"
  },
  "missing_inputs": [
    "available_days_per_week",
    "recent_result"
  ],
  "assumptions": [
    "Use effort guidance until a current performance anchor exists."
  ],
  "pace_strategy": {
    "training_anchor": "effort",
    "fallback": "Keep all quality guidance effort-based until a recent test or race is available."
  },
  "pattern_selection": {
    "family": "daniels-4day",
    "pattern_ids": ["D4-5K-FDN-A"],
    "variation_rule_ids": ["VR-01"],
    "source_files": [
      "references/plan-patterns/daniels-4day.md",
      "references/plan-patterns/variation-and-progression.md"
    ]
  },
  "framework": {
    "cycle_length_weeks": 12,
    "phases": [
      {
        "name": "foundation",
        "weeks": "1-4",
        "focus": ["volume stability", "easy support", "strides"]
      }
    ],
    "weekly_structure": [
      {
        "day": "Tue",
        "role": "quality-1",
        "session_type": "T",
        "is_optional": false
      }
    ]
  }
}
```

## JSON schema for detailed-plan

Use this when hard blockers are resolved.

```json
{
  "plan_mode": "detailed-plan",
  "goal": {
    "distance": "5k",
    "target": "sub-20",
    "goal_date": "2026-11-15"
  },
  "athlete": {
    "current_weekly_km": 42,
    "current_long_run_km": 14,
    "available_days_per_week": 4,
    "injury_status": "none"
  },
  "pace_strategy": {
    "training_anchor": "current",
    "current_anchor_source": "10k in 42:10 on 2026-03-10",
    "goal_pace_unlock_week": 8,
    "unlock_condition": "5k test <= 20:30",
    "fallback": "Keep T and I work anchored to current fitness."
  },
  "pattern_selection": {
    "family": "daniels-4day",
    "pattern_ids": ["D4-5K-EQ-A", "D4-5K-SPC-A"],
    "variation_rule_ids": ["VR-01", "VR-03", "L-T-01"],
    "source_files": [
      "references/plan-patterns/daniels-4day.md",
      "references/plan-patterns/variation-and-progression.md"
    ]
  },
  "assumptions": [
    "Current weekly volume assumed stable at 42 km."
  ],
  "weeks": [
    {
      "week": 1,
      "phase": "foundation",
      "target_total_km": 42,
      "sessions": [
        {
          "day": "Tue",
          "type": "T",
          "name": "Cruise intervals",
          "distance_km": 10,
          "quality": true,
          "is_optional": false,
          "counts_toward_total": true,
          "quality_km": 4,
          "warmup_km": 2,
          "cooldown_km": 2,
          "recovery_km": 2,
          "pace_anchor": "current"
        }
      ]
    }
  ]
}
```

## Session type vocabulary

Allowed values for `type`:

- `E`
- `M`
- `T`
- `I`
- `R`
- `Rest`
- `XT`

## Pace-anchor vocabulary

Allowed values for `pace_anchor`:

- `current`
- `goal`
- `effort`
- `mixed`

## Quality-session interpretation

Mark `quality: true` for:

- `T`
- `I`
- `R`
- race-specific simulations
- long runs or steady runs with meaningful `M`, `T`, or race-specific blocks

Mark `quality: false` for:

- easy runs
- recovery runs
- optional aerobic support runs
- most cross-training and strength-only entries

`M` can be either `true` or `false` depending on session role:

- `false` for plain steady aerobic support with low recovery cost
- `true` for structured `M` blocks that clearly function as a moderate quality exposure

## Integrity expectations for validator-friendly plans

- Every plan should include `plan_mode`.
- Detailed Daniels plans should include `pattern_selection`.
- `provisional-framework` should include `missing_inputs` and `framework`.
- `target_total_km` should match the sum of sessions where `counts_toward_total` is `true`, within normal rounding tolerance.
- Optional sessions should set both `is_optional` and `counts_toward_total`.
- Quality sessions should include `quality_km` whenever that helps cap checks.
- If any session uses `pace_anchor: "goal"`, the root object should define a `goal_pace_unlock_week` and `unlock_condition`.
