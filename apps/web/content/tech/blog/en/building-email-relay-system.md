---
series: building-from-first-principles
seriesOrder: 9
title: "Building an Email Relay System"
description: "The hard part of an email relay is not SMTP transport but preserving identity, thread, and authorization boundaries."
thesis: "A trustworthy email relay is not a forwarding script but a state system that preserves conversation identity and authority."
counterargument: "A proven email provider plus standard headers solves most cases, making a dedicated state-system model unnecessary overengineering."
publishedAt: "2026-07-10"
updatedAt: "2026-08-28"
verifiedAt: "2026-08-28"
tags: [backend, email, smtp, system-design]
status: experimental
publicationStatus: published
sourceUrl: https://github.com/kciter/kciter.github.io/blob/develop/src/drafts/2026/2026-07-10-building-email-relay-system.mdx
---

## Overview

Design an email relay system from SMTP sessions, address tokens, and reply parsing.

This deep dive preserves the source terminology and conceptual sequence as a concise technical reference.

::simulation{type="retry"}

## Source and scope

The document retains the source terminology, code links, and conceptual order.
