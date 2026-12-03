<script lang="ts">
import type { ToolbarSeparatorProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwToolbarSeparatorProps extends ToolbarSeparatorProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { ToolbarSeparator, injectToolbarRootContext, useForwardProps } from 'reka-ui'
import { computed } from 'vue'
import { toolbar } from '../../../theme/toolbar.js'
import { cn } from '../../../utils/cn.js'

const props = defineProps<NwToolbarSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const root = injectToolbarRootContext()
const classes = computed(() =>
  cn(
    toolbar({
      divider: root.orientation.value === 'vertical' ? 'horizontal' : 'vertical',
    }).separator(),
    props.class,
  ),
)
</script>

<template>
  <ToolbarSeparator v-bind="forwarded" :class="classes" />
</template>
