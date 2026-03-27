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

## Hard blockers vs soft blockers

Hard blockers:

- Unknown goal distance
- Unknown current training frequency
- Unknown current weekly volume

Soft blockers:

- No recent race result
- No exact goal date
- No pace zones
- No weather details

If soft blockers remain, generate with labeled assumptions.

## Minimal intake object

```json
{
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
- Pace anchors: use recent race or time-trial data; otherwise use effort/zone guidance
- Fifth run: treat as optional aerobic support rather than mandatory
- Strength training: assume optional unless the user requests integration
