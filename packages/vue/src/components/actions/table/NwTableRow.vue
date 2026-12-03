<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwTableRowProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  /** Marks the row selected with aria-selected and the selection bar. */
  readonly selected?: boolean
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed, inject } from 'vue'
import { table } from '../../../theme/table.js'
import { cn } from '../../../utils/cn.js'
import { TABLE_UI } from './context.js'

const props = withDefaults(defineProps<NwTableRowProps>(), { as: 'tr' })
const ui = inject(
  TABLE_UI,
  computed(() => table()),
)
const classes = computed(() => cn(ui.value.row(), props.class))
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :class="classes"
    :data-selected="selected ? '' : undefined"
    :aria-selected="selected ? true : undefined"
    data-slot="table-row"
    ><slot
  /></Primitive>
</template>
