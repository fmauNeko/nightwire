---
'@nyxwire/vue': patch
---

`NwFlavorSelect` types its `update:modelValue` payload as a flavor, never `undefined`, so `setFlavor` from `useFlavor()` handles it directly: `@update:model-value="setFlavor"` now type-checks.
