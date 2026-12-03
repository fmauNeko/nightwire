<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwTableProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly striped?: boolean
  /** Highlights the row under the pointer. */
  readonly hover?: boolean
  /** Tighter cell padding and smaller text. */
  readonly compact?: boolean
  /** Renders an NwTableCaption and names the scrollable region, which becomes keyboard focusable. */
  readonly caption?: string
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed, provide } from 'vue'
import { table } from '../../../theme/table.js'
import { cn } from '../../../utils/cn.js'
import { TABLE_UI } from './context.js'
import NwTableCaption from './NwTableCaption.vue'

const props = withDefaults(defineProps<NwTableProps>(), { as: 'table' })
const ui = computed(() =>
  table({ striped: props.striped, hover: props.hover, compact: props.compact }),
)
provide(TABLE_UI, ui)
</script>

<template>
  <div
    :role="caption ? 'region' : undefined"
    :aria-label="caption"
    :tabindex="caption ? 0 : undefined"
    :class="ui.wrapper()"
    data-slot="table-wrapper"
  >
    <Primitive :as="as" :as-child="asChild" :class="cn(ui.base(), props.class)" data-slot="table">
      <NwTableCaption v-if="caption">{{ caption }}</NwTableCaption>
      <slot />
    </Primitive>
  </div>
</template>
