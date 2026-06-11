---
sidebar_position: 11
title: Ask AI
---

# Ask AI

Ask AI is the in-app assistant. It uses an OpenAI-compatible API, and its requests are not
sent to our server — both your key and your prompts remain on your device.

You can use it to ask questions about your setup, your strategies, and your results. It
also powers Strategy Upgrade <V1/>, a cyclic loop in which each round sends the simulation
results and logs to the AI, which then proposes an improved strategy; repeated over `n`
iterations, this lets a strategy evolve agentically. Because the interface is
OpenAI-compatible, you can point it at any matching endpoint and supply your own key.
