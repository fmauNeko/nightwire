<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwTableBodyProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed, inject } from 'vue'
import { table } from '../../../theme/table.js'
import { cn } from '../../../utils/cn.js'
import { TABLE_UI } from './context.js'

const props = withDefaults(defineProps<NwTableBodyProps>(), { as: 'tbody' })
const ui = inject(
  TABLE_UI,
  computed(() => table()),
)
const classes = computed(() => cn(ui.value.body(), props.class))
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes" data-slot="table-body"
    ><slot
  /></Primitive>
</template>
