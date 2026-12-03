<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { TabsList, useForwardProps, useForwardExpose, type TabsListProps } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { tabs } from '../../../theme/tabs.js'
export interface NwTabsListProps extends TabsListProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwTabsListProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TabsList :ref="forwardRef" v-bind="forwarded" :class="cn(tabs().list(), props.class)"
    ><slot
  /></TabsList>
</template>
