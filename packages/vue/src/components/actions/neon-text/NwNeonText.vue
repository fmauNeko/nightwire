<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwNeonTextGlow } from '../../../theme/neon-text.js'
import type { NwIntent } from '../../../types.js'

export interface NwNeonTextProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly intent?: NwIntent
  /** `text` glows the glyphs, `halo` blooms the whole word, `none` keeps the ink flat. */
  readonly glow?: NwNeonTextGlow
  /** Fills the text with the wire gradient; replaces the intent ink. */
  readonly wire?: boolean
  /** Glitch burst on hover and focus; off under reduced motion. */
  readonly glitch?: boolean
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { neonText } from '../../../theme/neon-text.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwNeonTextProps>(), { as: 'span' })
const classes = computed(() =>
  cn(
    neonText({ intent: props.intent, glow: props.glow, wire: props.wire, glitch: props.glitch }),
    props.class,
  ),
)
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes"><slot /></Primitive>
</template>
