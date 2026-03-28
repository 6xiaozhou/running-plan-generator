# Intake Schema

Use this file first for any planning request.

## Minimum useful intake

Collect these fields if possible:

- Goal distance: `5k` or `10k`
- Goal type: target time, finish target, return-to-racing, or general improvement
- Goal date or available cycle length in weeks
- Current fitness anchor:
  - recent race result or time trial
  - or recent workout indicators if no race exists
  - or clearly labeled effort-based guidance if no performance result exists
- Current consistent weekly volume:
  - typical weekly km over the last 3-6 weeks
  - current longest run
- Available training days per week
- Hard constraints:
  - injury or pain
  - heat or climate issues
  - time limits per day
  - no-go weekdays

## High-value optional intake

- Age range and training age
- Preferred long-run day
- Access to track, treadmill, hills, or gym
- Cross-training availability
- Heart-rate zones or watch ecosystem
- Surface and terrain
- Recent interruption due to illness, travel, or races

## Output tiers

Use one of these two plan modes:

- `provisional-framework`
  - Use when one or more hard blockers remain.
  - Give phase logic, weekly pattern, and missing-input questions.
  - Still produce a structured framework object before prose.
  - Do not emit a fully executable week-by-week schedule with fixed daily prescriptions.
- `detailed-plan`
  - Use only when hard blockers are resolved.
  - Produce a structured detailed-plan object before prose.
  - A detailed plan should be structurally complete enough to validate.

## Hard blockers vs soft blockers

Hard blockers:

- Unknown goal distance
- Unknown goal type or target
- Unknown current weekly volume
- Unknown current training frequency or available training days
- Unknown injury or pain status
- No usable current fitness anchor at all

Soft blockers:

- No exact goal date
- No pace zones
- No weather details
- No exact recent race result when effort-based guidance is still usable

If hard blockers remain, produce only a `provisional-framework`.

If only soft blockers remain, generate with labeled assumptions.

Both modes should still create a structured artifact, even when the final answer is mainly markdown.

## Minimal intake object

```json
{
  "plan_mode": "detailed-plan",
  "goal_distance": "5k",
  "goal_type": "sub-20",
  "goal_date": "2026-11-15",
  "recent_result": {
    "distance": "10k",
    "time": "42:10",
    "date": "2026-03-10"
  },
  "current_weekly_km": 42,
  "current_long_run_km": 14,
  "available_days_per_week": 4,
  "preferred_days": ["Tue", "Wed", "Fri", "Sun"],
  "constraints": {
    "heat": true,
    "injury": "none",
    "time_limit_weekday_minutes": 75
  }
}
```

## Assumption defaults

If the user does not specify:

- Preferred methodology: default to Daniels
- Pace anchors: use recent race or time-trial data; otherwise use effort/zone guidance with lower confidence
- Fifth run: treat as optional aerobic support rather than mandatory
- Strength training: assume optional unless the user requests integration
- Never infer a fixed weekly training frequency from a nice-looking template alone
