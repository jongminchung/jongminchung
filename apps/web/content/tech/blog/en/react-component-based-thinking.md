---
series: react-ui-architecture
seriesOrder: 1
title: "Thinking in React Components"
description: "A good React component boundary is determined by ownership of state and data-flow tension, not by the size of a visual fragment."
thesis: "React components should be decomposed as units that own state and relational tension, not merely as visual chunks."
counterargument: "Following the visible page structure with small components is easier to navigate and reuse, while deeper ownership modeling is overengineering."
publishedAt: "2026-07-10"
updatedAt: "2026-08-28"
verifiedAt: "2026-08-28"
tags: [react, frontend, components, modeling]
status: experimental
publicationStatus: published
sourceUrl: https://github.com/kciter/kciter.github.io/blob/develop/src/drafts/2026/2026-07-10-react-component-based-thinking.mdx
---

## Overview

Understand React's component model through state, data flow, boundaries, and design tensions.

::simulation{type="flow" steps="Data|View model|Component|Screen"}
