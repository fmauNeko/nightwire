<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  TabsRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type TabsRootProps,
  type TabsRootEmits,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { intents } from '../../../theme/shared.js'
import type { NavigationSize } from '../../../theme/navigation.js'
import { tabs, type TabsVariant } from '../../../theme/tabs.js'
import type { NwIntent, NwOption } from '../../../types.js'
import NwTabsList from './NwTabsList.vue'
import NwTabsTrigger from './NwTabsTrigger.vue'
import NwTabsContent from './NwTabsContent.vue'
import NwTabsIndicator from './NwTabsIndicator.vue'
export interface NwTabsProps extends TabsRootProps {
  class?: HTMLAttributes['class']
  variant?: TabsVariant
  size?: NavigationSize
  stretch?: boolean
  intent?: NwIntent
  /** Renders one tab per option; each panel's content comes from the slot named after its value. */
  items?: readonly NwOption[]
  /** Accessible name of the generated tab list. */
  label?: string
}
const props = withDefaults(defineProps<NwTabsProps>(), {
  variant: 'line',
  size: 'md',
  stretch: false,
  intent: 'primary',
})
const emits = defineEmits<TabsRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'variant', 'size', 'stretch', 'intent', 'items', 'label'),
  emits,
)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TabsRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :default-value="defaultValue ?? items?.find((item) => !item.disabled)?.value"
    :data-variant="variant"
    :data-size="size"
    :data-stretch="stretch"
    :class="cn(tabs().root(), intents[intent], props.class)"
  >
    <template v-if="items">
      <NwTabsList :aria-label="label">
        <NwTabsTrigger
          v-for="item in items"
          :key="item.value"
          :value="item.value"
          :disabled="item.disabled"
          >{{ item.label }}</NwTabsTrigger
        >
        <NwTabsIndicator />
      </NwTabsList>
      <NwTabsContent v-for="item in items" :key="item.value" :value="item.value"
        ><slot :name="item.value" :item="item"
      /></NwTabsContent>
    </template>
    <slot v-else v-bind="slotProps" />
  </TabsRoot>
</template>
