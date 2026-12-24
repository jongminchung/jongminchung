---
series: building-from-first-principles
seriesOrder: 5
title: "Building a 3D Illusion Game"
description: "A 3D illusion game does not cheat physics; it chooses screen space as truth and turns projection loss into rules."
thesis: "The core of a good 3D illusion game is not a sophisticated physics engine but the decision about which coordinate system counts as truth."
counterargument: "Screen-space rules are camera-dependent tricks that cannot generalize into robust rules for ordinary 3D games."
publishedAt: "2026-07-10"
updatedAt: "2026-08-28"
verifiedAt: "2026-08-28"
tags: [graphics, game, 3d, geometry]
status: experimental
publicationStatus: published
sourceUrl: https://github.com/kciter/kciter.github.io/blob/develop/src/drafts/2026/2026-07-10-building-3d-illusion-game.mdx
---

## Overview

Combine projection, adjacency, and forced perspective to implement a 3D illusion puzzle.

This deep dive preserves the source terminology and conceptual sequence as a concise technical reference.

::simulation{type="projection"}

## Source and scope

The document retains the source terminology, code links, and conceptual order.
