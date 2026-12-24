---
title: "Do We Really Understand Pagination?"
description: "Pagination is not a UI technique for splitting lists; it is a consistency contract for order, duplication, and omission under change."
thesis: "A pagination strategy is not merely a performance option but a data-consistency contract that determines which list users actually observe."
counterargument: "Most product lists tolerate weak consistency, so simple offsets are more practical than elaborate cursor contracts."
publishedAt: "2026-07-05"
updatedAt: "2026-08-28"
verifiedAt: "2026-08-28"
tags: [database, pagination, distributed-systems, backend]
status: experimental
publicationStatus: published
sourceUrl: https://github.com/kciter/kciter.github.io/blob/develop/src/drafts/2026/2026-07-05-do-we-really-know-pagination.mdx
---

## Overview

Analyze pagination through offsets, cursors, tombstones, scatter-gather, and fanout.

This deep dive preserves the source terminology and conceptual sequence as a concise technical reference.

::simulation{type="pagination" rows="20" page-size="5"}

## Source and scope

The document retains the source terminology, code links, and conceptual order.
