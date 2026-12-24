---
series: building-from-first-principles
seriesOrder: 8
title: "Building a Coding Agent"
description: "A coding agent's capability depends more on how its harness connects tools, context, and evaluation than on the model label alone."
thesis: "Performance differences between coding agents arise more often from the harness organizing loops, tools, and context than from the model alone."
counterargument: "Even with the same harness, reasoning gaps between models are large enough that the foundation model still determines most performance and its ceiling."
publishedAt: "2026-07-10"
updatedAt: "2026-08-28"
verifiedAt: "2026-08-28"
tags: [ai, agent, llm, tools]
status: experimental
publicationStatus: published
sourceUrl: https://github.com/kciter/kciter.github.io/blob/develop/src/drafts/2026/2026-07-10-building-coding-agent.mdx
---

## Overview

Build a small coding agent through its loop, tool calls, context growth, and ablation tests.

::simulation{type="flow" steps="Request|Tool selection|Execution|Observation|Answer"}
