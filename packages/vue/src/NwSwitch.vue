<script setup lang="ts">
import { Label, SwitchRoot, SwitchThumb } from 'reka-ui'
import { useId } from 'vue'
import { interactive } from './theme.js'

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
  <div class="inline-flex min-h-8 items-center gap-2">
    <SwitchRoot
      v-bind="$attrs"
      :id="id ?? fallbackId"
      :name="name"
      :required="required"
      :disabled="disabled"
      :model-value="model"
      :class="[
        'group inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-line-strong bg-canvas px-0.5 data-[state=checked]:bg-primary hover:border-line-bright',
        interactive,
      ]"
      @update:model-value="change"
    >
      <SwitchThumb
        class="size-4 rounded-full bg-fg data-[state=checked]:translate-x-5 data-[state=checked]:bg-on-primary rtl:data-[state=checked]:-translate-x-5 motion-safe:transition-transform"
      />
    </SwitchRoot>
    <Label :for="id ?? fallbackId" class="text-sm">{{ label }}</Label>
  </div>
</template>
