<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwGlow, NwIntent, NwSize } from '../../../types.js'

export interface NwHudPanelProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly intent?: NwIntent
  /** Padding step of the header, body and footer. */
  readonly size?: NwSize
  /** Header title; it also names the panel. */
  readonly title?: string
  readonly titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span'
  /** Status readout after the title, led by a diamond marker. */
  readonly status?: string
  /** Pulses the status marker; the text stays steady. */
  readonly alarm?: boolean
  /** Cut corners (default on). */
  readonly cut?: boolean
  readonly wire?: boolean
  readonly scanlines?: boolean
  /** Sunken opaque fill instead of the panel surface. */
  readonly solid?: boolean
  readonly glow?: NwGlow
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed, useId, useSlots } from 'vue'
import { hudPanel } from '../../../theme/hud-panel.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwHudPanelProps>(), {
  as: 'section',
  titleAs: 'h3',
  cut: true,
})
const slots = useSlots()
const titleId = useId()
const ui = computed(() =>
  hudPanel({
    intent: props.intent,
    size: props.size,
    cut: props.cut,
    wire: props.wire,
    scanlines: props.scanlines,
    solid: props.solid,
    alarm: props.alarm,
    glow: props.glow,
  }),
)
const hasStatus = computed(() => !!props.status || !!slots['status'])
const hasHeader = computed(
  () => !!props.title || hasStatus.value || !!slots['header'] || !!slots['actions'],
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :aria-labelledby="title && !$slots['header'] ? titleId : undefined"
    :data-intent="intent ?? 'primary'"
    :class="cn(ui.base(), props.class)"
    data-slot="hud-panel"
  >
    <header v-if="hasHeader" :class="ui.header()">
      <slot name="header">
        <component :is="titleAs" v-if="title" :id="titleId" :class="ui.title()">{{
          title
        }}</component>
      </slot>
      <span v-if="hasStatus" :class="ui.status()"
        ><slot name="status">{{ status }}</slot></span
      >
      <div v-if="$slots['actions']" :class="ui.actions()"><slot name="actions" /></div>
    </header>
    <div :class="ui.body()"><slot /></div>
    <footer v-if="$slots['footer']" :class="ui.footer()"><slot name="footer" /></footer>
  </Primitive>
</template>
