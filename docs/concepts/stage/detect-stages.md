---
sidebar_position: 3
title: Detect Stages
---

# Detect Stages

A detect stage **tests a condition** and fires a stage point when it is true.

## Core detectors

| Stage | Condition |
| --- | --- |
| **ConstantUpper** | value is above a constant (level test) |
| **ConstantLower** | value is below a constant |
| **CrossOver** | one column crosses **above** another |
| **DeadCross** | one column crosses **below** another |

## More detectors

| Stage | Condition |
| --- | --- |
| **CrossOverConstant** | column crosses a constant — unlike `ConstantUpper`, crossing avoids re-firing every bar |
| **InRange / OutRange** | value between / outside two constants |
| **SlopePositive / SlopeNegative** | a derived slope column `> 0` / `< 0` |
| **Divergence** | price makes a new high but the indicator doesn't (classic reversal) |
| **ConsecutiveN** | condition true for `N` bars in a row (debounce) |
| **PercentChangeOver** | move `> X%` within a window (breakout / gap) |
| **ZScoreExtreme** | normalized value beyond ±N std (mean-reversion entry) |
| **VolumeSpike** | volume spike — currently inline in MomentumBurst, worth a standalone |
| **NewHigh / NewLow** | rolling-window high / low break (Donchian) |
| **Plateau / Flat** | `abs(slope) < threshold` (consolidation detector) |

:::tip Level vs. cross
A **level** test (`ConstantUpper`) is true on every bar the value stays above the line.
A **cross** test fires only on the bar it crosses. Use a cross when you want one signal,
not a continuous one.
:::
