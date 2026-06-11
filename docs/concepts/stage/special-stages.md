---
sidebar_position: 4
title: Special Stages
---

# Special Stages

A special stage handles **control flow and side effects** — gating, pausing, or
requesting approval — rather than pure math.

| Stage | Role |
| --- | --- |
| **HumanInTheLoop** | Pause and emit an approval request. Gate on `notify_stop` / `time`, tied into the FeedCard human-loop button. |
| **TimeWindow** | Only fire inside session hours (e.g. skip the open auction or power hour). |
| **Cooldown** | Suppress firing for `N` bars after a previous fire (anti-overtrade). |
| **MaxPositionsGate** | Block if the portfolio is already at capacity. |
| **NewsHalt / EventGate** | Suppress around earnings / FOMC timestamps. |

## HumanInTheLoop

When a signal reaches a HumanInTheLoop stage, the order is held and surfaced in the feed
rather than being sent straight to the broker. With `notify_stop` enabled the trade is
paused and will only proceed if you approve it before the timer expires; otherwise the
stage runs in "allow" mode, where the trade proceeds automatically unless you intervene
to stop it. This is the safety stage to rely on before allowing the platform to trade
fully automatically.
