<script setup lang="ts">
import { Check, Minus } from '@lucide/vue'
import { CheckboxRoot, CheckboxIndicator, Label } from 'reka-ui'
import { useId } from 'vue'
import { interactive } from './theme.js'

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
  <div class="inline-flex min-h-8 items-center gap-2">
    <CheckboxRoot
      v-bind="$attrs"
      :id="id ?? fallbackId"
      :name="name"
      :value="value"
      :required="required"
      :disabled="disabled"
      :model-value="model"
      :class="[
        'grid size-6 shrink-0 place-items-center rounded-sm border border-line-strong bg-canvas data-[state=checked]:bg-primary data-[state=checked]:text-on-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-on-primary hover:border-line-bright',
        interactive,
      ]"
      @update:model-value="change"
    >
      <CheckboxIndicator>
        <Minus v-if="model === 'indeterminate'" aria-hidden="true" class="size-4" />
        <Check v-else aria-hidden="true" class="size-4" />
      </CheckboxIndicator>
    </CheckboxRoot>
    <Label :for="id ?? fallbackId" class="text-sm">{{ label }}</Label>
  </div>
</template>
