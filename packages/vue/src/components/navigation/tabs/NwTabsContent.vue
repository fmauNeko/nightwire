<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { TabsContent, useForwardProps, useForwardExpose, type TabsContentProps } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { tabs } from '../../../theme/tabs.js'
export interface NwTabsContentProps extends TabsContentProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwTabsContentProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TabsContent :ref="forwardRef" v-bind="forwarded" :class="cn(tabs().content(), props.class)"
    ><slot
  /></TabsContent>
</template>
