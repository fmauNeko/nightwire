<script lang="ts">
import type { ToolbarRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwToolbarProps extends ToolbarRootProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { ToolbarRoot, useForwardProps } from 'reka-ui'
import { computed } from 'vue'
import { toolbar } from '../../../theme/toolbar.js'
import { cn } from '../../../utils/cn.js'

const props = defineProps<NwToolbarProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const classes = computed(() => cn(toolbar({ orientation: props.orientation }).base(), props.class))
</script>

<template>
  <ToolbarRoot v-bind="forwarded" :class="classes"><slot /></ToolbarRoot>
</template>
