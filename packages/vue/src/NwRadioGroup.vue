<script setup lang="ts">
import { Label, RadioGroupRoot, RadioGroupItem, RadioGroupIndicator } from 'reka-ui'
import { useId } from 'vue'
import { interactive } from './theme.js'
import type { NwOption } from './options.js'

defineProps<{
  readonly label: string
  readonly options: readonly NwOption[]
  readonly name?: string
  readonly required?: boolean
  readonly disabled?: boolean
  readonly orientation?: 'horizontal' | 'vertical'
}>()
const model = defineModel<string>()
const id = useId()
function change(value: unknown) {
  if (typeof value === 'string') model.value = value
}
</script>
<template>
  <RadioGroupRoot
    :aria-label="label"
    :model-value="model"
    :name="name"
    :required="required"
    :disabled="disabled"
    :orientation="orientation ?? 'vertical'"
    :class="['flex flex-wrap gap-2', orientation !== 'horizontal' && 'flex-col']"
    @update:model-value="change"
  >
    <div
      v-for="(item, index) in options"
      :key="item.value"
      class="inline-flex min-h-8 items-center gap-2"
    >
      <RadioGroupItem
        :id="`${id}-${index}`"
        :value="item.value"
        :disabled="item.disabled"
        :class="[
          'grid size-6 shrink-0 place-items-center rounded-full border border-line-strong bg-canvas hover:border-line-bright',
          interactive,
        ]"
      >
        <RadioGroupIndicator class="size-3 rounded-full bg-primary" />
      </RadioGroupItem>
      <Label :for="`${id}-${index}`" class="text-sm">{{ item.label }}</Label>
    </div>
  </RadioGroupRoot>
</template>
