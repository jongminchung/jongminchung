---
title: "Before, after, and diff"
purpose: "Compare the effect of a change under the same conditions."
caution: "Give each item a specific title and explain changes with text and +/− markers as well as color."
---

::::comparison{title="Before and after"}

:::comparison-item{title="Before"}

Using only the user identifier conflates different requests.

:::

:::comparison-item{title="After"}

Include the request identifier to distinguish operations.

:::


::::


:::::code-example


```ts title="key-change.ts"
const key = userId; // [!code --]
const key = userId + ":" + requestId; // [!code ++]
```


:::::
