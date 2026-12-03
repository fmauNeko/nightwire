<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { TabsIndicator, useForwardProps, useForwardExpose, type TabsIndicatorProps } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { tabs } from '../../../theme/tabs.js'
export interface NwTabsIndicatorProps extends TabsIndicatorProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwTabsIndicatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TabsIndicator
    :ref="forwardRef"
    v-bind="forwarded"
    aria-hidden="true"
    :class="cn(tabs().indicator(), props.class)"
    ><slot
  /></TabsIndicator>
</template>
