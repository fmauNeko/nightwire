---
'@nyxwire/vue': patch
---

`@nyxwire/vue` ships one module per component, as its docs say, instead of a single bundled `index.js`, so bundlers split and tree-shake it per component: a page or route that uses `NwButton` no longer loads the date pickers. `@nyxwire/vue/tailwind.css` scans every built file.
