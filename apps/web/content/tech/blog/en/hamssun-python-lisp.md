---
series: building-from-first-principles
seriesOrder: 2
title: "Hamssun: Building a Python Lisp"
description: "A small Lisp interpreter shows with minimal code that evaluation rules, not parsing, are the essence of a language."
thesis: "The shortest route to the essence of programming languages is to build an evaluator for a syntactically small Lisp."
counterargument: "Lisp's homoiconicity and tiny grammar avoid the syntax, type, and runtime problems that make ordinary languages difficult."
publishedAt: "2026-07-10"
updatedAt: "2026-08-28"
verifiedAt: "2026-08-28"
tags: [language, interpreter, python, lisp]
status: experimental
publicationStatus: published
sourceUrl: https://github.com/kciter/kciter.github.io/blob/develop/src/drafts/2026/2026-07-10-hamssun-python-lisp.mdx
---

## Overview

Build a small Lisp interpreter through S-expressions, evaluation traces, and a REPL.

::simulation{type="flow" steps="(+ 1 2)|Tokens|AST|Eval|3"}
