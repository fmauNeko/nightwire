<script setup lang="ts">
import { switchSlots } from '../../../theme/switch.js'
import { Label, SwitchRoot, SwitchThumb } from 'reka-ui'
import { useId } from 'vue'
import { interactive } from '../../../theme/shared.js'

defineOptions({ inheritAttrs: false })
defineProps<{
  readonly id?: string
  readonly label: string
  readonly name?: string
  readonly required?: boolean
  readonly disabled?: boolean
}>()
const model = defineModel<boolean>({ default: false })
const fallbackId = useId()
function change(value: boolean | null) {
  model.value = value ?? false
}
</script>
<template>
  <div :class="switchSlots.wrapper">
    <SwitchRoot
      v-bind="$attrs"
      :id="id ?? fallbackId"
      :name="name"
      :required="required"
      :disabled="disabled"
      :model-value="model"
      :class="[switchSlots.control, interactive]"
      @update:model-value="change"
    >
      <SwitchThumb :class="switchSlots.thumb" />
    </SwitchRoot>
    <Label :for="id ?? fallbackId" :class="switchSlots.label">{{ label }}</Label>
  </div>
</template>
