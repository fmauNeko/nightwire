# @nyxwire/vue

## 0.1.1

### Patch Changes

- 87c4881: `NwFlavorSelect` types its `update:modelValue` payload as a flavor, never `undefined`, so `setFlavor` from `useFlavor()` handles it directly: `@update:model-value="setFlavor"` now type-checks.
- @nyxwire/palette@0.1.1
  - @nyxwire/tailwind@0.1.1
