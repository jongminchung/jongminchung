---
series: react-ui-architecture
seriesOrder: 2
title: "Modeling Series: View Models"
description: "UI change stays manageable when view-specific decisions become an explicit view model instead of leaking into domain models or components."
thesis: "In complex UI, an explicit view model is more maintainable than rendering the domain model directly."
counterargument: "A separate view model duplicates types and transformation layers, while direct server responses are clearer for simple screens."
publishedAt: "2025-04-18"
updatedAt: "2026-08-28"
verifiedAt: "2026-08-28"
tags: [modeling, frontend, view-model, architecture]
status: stable
publicationStatus: published
sourceUrl: https://kciter.so/posts/modeling-series-view-model/
---

## Overview

Model presentation requirements explicitly with a table-oriented view model.

::simulation{type="flow" steps="Data|View model|Component|Screen"}
