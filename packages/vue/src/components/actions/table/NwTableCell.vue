<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwTableCellProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed, inject } from 'vue'
import { table } from '../../../theme/table.js'
import { cn } from '../../../utils/cn.js'
import { TABLE_UI } from './context.js'

const props = withDefaults(defineProps<NwTableCellProps>(), { as: 'td' })
const ui = inject(
  TABLE_UI,
  computed(() => table()),
)
const classes = computed(() => cn(ui.value.cell(), props.class))
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes" data-slot="table-cell"
    ><slot
  /></Primitive>
</template>
