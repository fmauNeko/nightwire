import { createExpressiveCodeOptions, normalizeStarlightOptions } from '@nightwire/starlight'

// The Expressive Code options live here rather than in astro.config.mjs: the per-flavor code themes
// switch through a selector function, and Starlight's <Code> component needs the Expressive Code
// options in the Astro config to be JSON-serializable.
export default createExpressiveCodeOptions(undefined, normalizeStarlightOptions())
