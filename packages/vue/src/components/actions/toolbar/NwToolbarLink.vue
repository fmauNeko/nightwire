<script lang="ts">
import type { ToolbarLinkProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwToolbarLinkProps extends ToolbarLinkProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { ToolbarLink, useForwardProps } from 'reka-ui'
import { computed } from 'vue'
import { toolbar } from '../../../theme/toolbar.js'
import { cn } from '../../../utils/cn.js'

const props = defineProps<NwToolbarLinkProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const classes = computed(() => cn(toolbar().link(), props.class))
</script>

<template>
  <ToolbarLink v-bind="forwarded" :class="classes"><slot /></ToolbarLink>
</template>
