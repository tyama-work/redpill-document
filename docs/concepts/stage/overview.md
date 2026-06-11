---
sidebar_position: 1
title: Stage
---

# Stage

A **stage** is one small, reusable unit of strategy logic. You chain stages together
into **lanes** to build a full signal (see [Strategy / Lane](../strategy-and-lanes)).

There are three kinds:

| Kind | Job | Output |
| --- | --- | --- |
| [**Transform**](./transform-stages) | Compute a derived column from existing data | A new column (e.g. `to`) other stages can read |
| [**Detect**](./detect-stages) | Test a condition | Fires a stage point when the condition is true |
| [**Special**](./special-stages) | Control flow & side effects | Gates, pauses, or approvals — not pure math |

A typical lane is: **Transform** (prepare a column) → **Detect** (fire on it) →
**Special** (gate the fire).

All stages are open source — read or backtest any of them before trusting it.

:::tip How a stage fires
A detect stage adds its **stage point** when its condition is met. When a lane's
accumulated points cross a position threshold (e.g. `>= 2` → Long), the strategy emits
an order.
:::
