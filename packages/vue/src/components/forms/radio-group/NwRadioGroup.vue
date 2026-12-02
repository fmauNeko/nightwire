<script setup lang="ts">
import { radioGroupSlots } from '../../../theme/radio-group.js'
import { Label, RadioGroupRoot, RadioGroupItem, RadioGroupIndicator } from 'reka-ui'
import { useId } from 'vue'
import { interactive } from '../../../theme/shared.js'
import type { NwOption } from '../../../types.js'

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
    :class="[radioGroupSlots.root, orientation !== 'horizontal' && radioGroupSlots.vertical]"
    @update:model-value="change"
  >
    <div v-for="(item, index) in options" :key="item.value" :class="radioGroupSlots.choice">
      <RadioGroupItem
        :id="`${id}-${index}`"
        :value="item.value"
        :disabled="item.disabled"
        :class="[radioGroupSlots.control, interactive]"
      >
        <RadioGroupIndicator :class="radioGroupSlots.indicator" />
      </RadioGroupItem>
      <Label :for="`${id}-${index}`" :class="radioGroupSlots.label">{{ item.label }}</Label>
    </div>
  </RadioGroupRoot>
</template>
