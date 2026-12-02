<script setup lang="ts">
import { checkboxSlots } from '../../../theme/checkbox.js'
import { Check, Minus } from '@lucide/vue'
import { CheckboxRoot, CheckboxIndicator, Label } from 'reka-ui'
import { useId } from 'vue'
import { interactive } from '../../../theme/shared.js'

defineOptions({ inheritAttrs: false })
defineProps<{
  readonly id?: string
  readonly label: string
  readonly name?: string
  readonly value?: string
  readonly required?: boolean
  readonly disabled?: boolean
}>()
const model = defineModel<boolean | 'indeterminate'>({ default: false })
const fallbackId = useId()
function change(value: boolean | 'indeterminate' | null) {
  model.value = value ?? false
}
</script>
<template>
  <div :class="checkboxSlots.wrapper">
    <CheckboxRoot
      v-bind="$attrs"
      :id="id ?? fallbackId"
      :name="name"
      :value="value"
      :required="required"
      :disabled="disabled"
      :model-value="model"
      :class="[checkboxSlots.control, interactive]"
      @update:model-value="change"
    >
      <CheckboxIndicator>
        <Minus v-if="model === 'indeterminate'" aria-hidden="true" :class="checkboxSlots.icon" />
        <Check v-else aria-hidden="true" :class="checkboxSlots.icon" />
      </CheckboxIndicator>
    </CheckboxRoot>
    <Label :for="id ?? fallbackId" :class="checkboxSlots.label">{{ label }}</Label>
  </div>
</template>
