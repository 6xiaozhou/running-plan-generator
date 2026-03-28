# Plan Patterns: Selection Guide

Use this file when a Daniels plan needs week-level composition, not just macro logic.

Always pair one frequency file with `variation-and-progression.md`.

## Family selection

- `available_days_per_week = 3`
  - Read `daniels-3day.md`
- `available_days_per_week = 4` and goal is 5k or 10k
  - Read `daniels-4day.md`
- `available_days_per_week = 5`
  - Read `daniels-5day.md`
- `available_days_per_week >= 6`, or the athlete already trains in a classic `Q1 / Q2 / Q3` rhythm
  - Read `daniels-q123-high-frequency.md`

## Quick route matrix

- `5k + 3 days/week + foundation`
  - Start with `D3-5K-FDN-A`
- `5k + 3 days/week + specific`
  - Start with `D3-5K-SPC-A`
- `10k + 3 days/week`
  - Start with `D3-10K-THR-A`
- `5k + 4 days/week + foundation`
  - Start with `D4-5K-FDN-A`
- `5k + 4 days/week + early quality`
  - Start with `D4-5K-EQ-A`
- `5k + 4 days/week + specific`
  - Start with `D4-5K-SPC-A`
- `10k + 4 days/week + foundation`
  - Start with `D4-10K-FDN-A`
- `10k + 4 days/week + specific`
  - Start with `D4-10K-THR-A`
- `5k + 5 days/week + foundation`
  - Start with `D5-5K-FDN-A`
- `5k + 5 days/week + specific`
  - Start with `D5-5K-SPC-A`
- `10k + 5 days/week + threshold build`
  - Start with `D5-10K-THR-A`
- `10k + 5 days/week + specific`
  - Start with `D5-10K-SPC-A`
- `5k/10k + 6+ days/week`
  - Start with one `DHF-*` pattern that matches the current phase and goal

## When to choose pattern files

Read plan-pattern files when at least one of these is true:

- the plan is becoming mechanically repetitive
- a detailed week-by-week plan is being generated
- the athlete's training frequency materially changes session placement
- the weekly structure should feel recognizably Daniels-like rather than generic

## Output rule

Every detailed Daniels plan should record pattern choice in `pattern_selection`.

Recommended shape:

```json
{
  "pattern_selection": {
    "family": "daniels-4day",
    "pattern_ids": ["D4-5K-EQ-A", "D4-5K-SPC-A"],
    "variation_rule_ids": ["VR-01", "VR-04"],
    "source_files": [
      "references/plan-patterns/daniels-4day.md",
      "references/plan-patterns/variation-and-progression.md"
    ]
  }
}
```
