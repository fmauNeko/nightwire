import type { Component, Plugin } from 'vue'
import * as foundations from './foundations/index.js'
import * as actions from './components/actions/index.js'
import * as forms from './components/forms/index.js'
import * as selection from './components/selection/index.js'
import * as datetime from './components/datetime/index.js'
import * as color from './components/color/index.js'
import * as overlays from './components/overlays/index.js'
import * as navigation from './components/navigation/index.js'

function isComponent(value: unknown): value is Component {
  if (typeof value === 'function') return true
  return typeof value === 'object' && value !== null && ('setup' in value || 'render' in value)
}

export const NightwirePlugin: Plugin = {
  install(app) {
    for (const family of [
      foundations,
      actions,
      forms,
      selection,
      datetime,
      color,
      overlays,
      navigation,
    ]) {
      for (const [name, component] of Object.entries(family)) {
        if (name.startsWith('Nw') && isComponent(component)) {
          app.component(name, component)
        }
      }
    }
  },
}
