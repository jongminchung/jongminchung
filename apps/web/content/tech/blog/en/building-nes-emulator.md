---
series: building-from-first-principles
seriesOrder: 6
title: "Building an NES Emulator"
description: "NES emulation accuracy depends less on CPU instruction coverage than on reproducing the timing contract shared by the CPU, PPU, and APU."
thesis: "An emulator is not an instruction interpreter; it is a software reconstruction of the timing contracts among hardware components."
counterargument: "Most games run with approximate timing, so emphasizing cycle accuracy in an educational emulator is unnecessary complexity."
publishedAt: "2026-07-07"
updatedAt: "2026-08-28"
verifiedAt: "2026-08-28"
tags: [emulator, wasm, rust, game]
status: experimental
publicationStatus: published
sourceUrl: https://github.com/kciter/kciter.github.io/blob/develop/src/drafts/2026/2026-07-07-building-nes-emulator.mdx
---

## Overview

Connect a 6502 CPU, PPU, tiles, audio, and WebAssembly to emulate the NES in a browser.

This deep dive preserves the source terminology and conceptual sequence as a concise technical reference.

::simulation{type="flow" steps="PC → ROM|Fetch|Decode|Execute|PC → ROM"}

## Source and scope

The document retains the source terminology, code links, and conceptual order.
