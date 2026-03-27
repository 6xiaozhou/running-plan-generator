# Output Spec

Use this structure when generating a plan.

## Markdown output

Prefer this section order:

1. `Athlete Summary`
2. `Assumptions`
3. `Planning Logic`
4. `Phase Breakdown`
5. `Weekly Plan`
6. `Monitoring and Adjustment Rules`

## Required content

Every generated plan should include:

- Goal and time horizon
- Current starting point
- Weekly training frequency
- Phase intent
- Session structure by day
- Zone / effort guidance
- A short note on what to change if fatigue, heat, or missed training appears

## JSON schema for validator-compatible plans

Use this only when you need a machine-checkable artifact.

```json
{
  "goal": {
    "distance": "5k",
    "target": "sub-20",
    "goal_date": "2026-11-15"
  },
  "assumptions": [
    "Current weekly volume assumed stable at 42 km."
  ],
  "weeks": [
    {
      "week": 1,
      "phase": "foundation",
      "total_km": 42,
      "sessions": [
        {
          "day": "Tue",
          "type": "E",
          "name": "Aerobic support run",
          "distance_km": 8,
          "quality": false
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

## Quality-session interpretation

Mark `quality: true` for:

- `T`
- `I`
- `R`
- race-specific simulations

Mark `quality: false` for:

- easy runs
- recovery runs
- optional aerobic support runs
- most cross-training and strength-only entries
