---
title: "Throughput and Latency"
description: "Concurrency improves throughput only to a limit; beyond saturation, queues increase latency nonlinearly."
thesis: "Throughput optimization is not the continual addition of concurrency but finding the saturation point before latency explodes and controlling the queue."
counterargument: "With sufficient horizontal scaling and autoscaling, adding resources is simpler and more economical than analyzing saturation points."
publishedAt: "2026-07-04"
updatedAt: "2026-08-28"
verifiedAt: "2026-08-28"
tags: [performance, concurrency, latency, system-design]
status: experimental
publicationStatus: published
sourceUrl: https://github.com/kciter/kciter.github.io/blob/develop/src/materials/throughput-and-latency/index.ts
---

## Overview

Explain throughput and latency with Little's Law, concurrency, execution models, and utilization curves.

::simulation{type="queue"}
