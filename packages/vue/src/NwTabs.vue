<script setup lang="ts">
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from 'reka-ui'
import { focus, interactive } from './theme.js'
import type { NwOption } from './options.js'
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
      :class="[
        'flex flex-wrap gap-1 border-b border-line pb-2',
        orientation === 'vertical' && 'flex-col items-start',
      ]"
    >
      <TabsTrigger
        v-for="tab in tabs"
        :key="tab.value"
        :value="tab.value"
        :disabled="tab.disabled"
        :class="[
          'min-h-8 rounded-sm px-3 text-sm text-fg-muted hover:bg-panel-hover hover:text-fg data-[state=active]:bg-panel-active data-[state=active]:font-semibold data-[state=active]:text-fg',
          interactive,
        ]"
      >
        {{ tab.label }}
      </TabsTrigger>
    </TabsList>
    <TabsContent
      v-for="tab in tabs"
      :key="tab.value"
      :value="tab.value"
      :class="['rounded-sm py-3', focus]"
    >
      <slot :name="tab.value" :tab="tab" />
    </TabsContent>
  </TabsRoot>
</template>
