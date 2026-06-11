---
sidebar_position: 7
title: Broker
---

# Broker

The Broker is the execution layer that places and tracks orders at your brokerage. It runs
on your own device, so your API key never reaches our server.

It submits buy and sell orders and holds them in a queue until they resolve, tracking each
order's status — filled, partially filled, cancelled, or expired — and reporting fills back
to the [Portfolio](./portfolio) and the [Bank](./bank). Because it reports the available
buying power, order sizes are never allowed to exceed what the broker will accept. Entry
and exit prices are estimated from the latest bar with a safety margin, governed by
`safety_entry_price_rate` and `safety_sell_price_rate`, so the platform does not chase
fills. Once the configured trade-end time has passed, the Broker stops opening new
positions, and it fully supports paper mode, including liquidating the paper account. The
supported broker backend is currently Alpaca.

These options are configured under [Settings → Broker](./settings#broker).
