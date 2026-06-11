---
sidebar_position: 1
slug: /
title: The RED PILL
---

# The RED PILL

**RED PILL is an AI-assisted algorithmic trading platform built for everyone.**

![The RED PILL dashboard — the entry point, showing current equity, buying power and a live log](./images/dashboard.png)

RED PILL lets you assemble a custom strategy from more than twenty modular signal
stages <V1/> with the help of AI, then validate it through fast, repeatable backtests
before any capital is at risk. The results of each simulation can be fed back to the AI,
which refines the strategy across successive agentic iterations <V1/>. When you are
ready to trade, execution is a single click, and the engine is capable of placing well
over a thousand orders an hour. For anyone who would rather not watch the screen all day,
the human-in-the-loop stage <V1/> holds each order for your approval before it reaches
the market.

The platform runs in the browser and as a desktop application for Windows, macOS, and
Linux, with iOS and Android clients to follow <V1/>. It currently covers US S&P 500
equities; Japanese (Tosho) listings are next <V1 label="v1.0+"/>.

## Where the name comes from

> The red pill and blue pill are metaphorical terms representing a choice between
> learning an unsettling, life-changing truth (the red pill) or remaining in the
> comfortable illusion of ordinary reality (the blue pill). They were props in the
> 1999 film *The Matrix*.

{/* TODO: drop the artwork at static/img/two_hand.png, then enable the image below */}
{/* ![two hands offering pills](/img/two_hand.png) */}

## Stack & Broker API

| Layer | Technology |
| --- | --- |
| **App** | Frontend (React, shadcn/ui) + Strategy Calculation Engine (Rust, Tauri) |
| **Server** | Backend & training (Python, SQL) + Docker + AWS |

Both the heavy calculation and the broker connection run on your own device rather than
on a central server.

:::warning Your API key never leaves your device
RED PILL does not transmit your API key to the server; it is held only on your device,
for reasons of both security and ethics. If you uninstall and reinstall the app, the key
cannot be recovered, so keep a backup.
:::

## Disclaimer

Every signal and calculation in RED PILL is open source and can be modified to build your
own plugins, and you are encouraged to verify them either by reading the source or by
backtesting. The platform is provided without warranty: we cannot be held liable for any
damages arising from its use, nor for any unpredictable decision it may make. Should
anything unexpected occur, use the emergency-stop button, or cancel all orders directly
from your broker's website. The more thoroughly you understand the source and its
behavior, the more predictable the system you build on top of it will be.

:::danger Start safe
Paper-trade for several days first, then begin in human-in-the-loop mode before allowing
the platform to trade fully automatically.
:::
