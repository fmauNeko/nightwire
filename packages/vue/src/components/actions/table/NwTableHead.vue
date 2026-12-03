<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwTableHeadProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  /** Sort state of the column: sets aria-sort and shows the direction icon. */
  readonly sort?: 'ascending' | 'descending' | 'none'
}
</script>

<script setup lang="ts">
import { ArrowDown, ArrowUp, ChevronsUpDown } from '@lucide/vue'
import { Primitive } from 'reka-ui'
import { computed, inject } from 'vue'
import { table } from '../../../theme/table.js'
import { cn } from '../../../utils/cn.js'
import { TABLE_UI } from './context.js'

const props = withDefaults(defineProps<NwTableHeadProps>(), { as: 'th' })
const ui = inject(
  TABLE_UI,
  computed(() => table()),
)
const classes = computed(() => cn(ui.value.head(), props.class))
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    scope="col"
    :aria-sort="sort"
    :class="classes"
    data-slot="table-head"
  >
    <span v-if="sort" class="inline-flex items-center gap-1.5">
      <slot />
      <ArrowUp v-if="sort === 'ascending'" :class="ui.sortIcon()" aria-hidden="true" />
      <ArrowDown v-else-if="sort === 'descending'" :class="ui.sortIcon()" aria-hidden="true" />
      <ChevronsUpDown v-else :class="[ui.sortIcon(), 'opacity-60']" aria-hidden="true" />
    </span>
    <slot v-else />
  </Primitive>
</template>
