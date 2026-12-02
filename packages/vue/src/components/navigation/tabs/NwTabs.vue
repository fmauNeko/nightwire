<script setup lang="ts">
import { tabsSlots } from '../../../theme/tabs.js'
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from 'reka-ui'
import { focus, interactive } from '../../../theme/shared.js'
import type { NwOption } from '../../../types.js'
defineProps<{
  readonly label: string
  readonly tabs: readonly NwOption[]
  readonly orientation?: 'horizontal' | 'vertical'
  readonly activationMode?: 'automatic' | 'manual'
}>()
const model = defineModel<string>()
function choose(value: string | number) {
  if (typeof value === 'string') model.value = value
}
</script>
<template>
  <TabsRoot
    :model-value="model ?? tabs.find((tab) => !tab.disabled)?.value"
    :orientation="orientation"
    :activation-mode="activationMode"
    @update:model-value="choose"
  >
    <TabsList
      :aria-label="label"
      :class="[tabsSlots.list, orientation === 'vertical' && tabsSlots.vertical]"
    >
      <TabsTrigger
        v-for="tab in tabs"
        :key="tab.value"
        :value="tab.value"
        :disabled="tab.disabled"
        :class="[tabsSlots.trigger, interactive]"
      >
        {{ tab.label }}
      </TabsTrigger>
    </TabsList>
    <TabsContent
      v-for="tab in tabs"
      :key="tab.value"
      :value="tab.value"
      :class="[tabsSlots.content, focus]"
    >
      <slot :name="tab.value" :tab="tab" />
    </TabsContent>
  </TabsRoot>
</template>
