<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { InputVariants } from '../../../theme/input.js'
export interface NwInputProps {
  readonly class?: HTMLAttributes['class']
  readonly modelValue?: string | number
  readonly defaultValue?: string | number
  readonly type?: 'text' | 'email' | 'password' | 'search' | 'number' | 'tel' | 'url'
  readonly size?: InputVariants['size']
  readonly invalid?: boolean
}
</script>
<script setup lang="ts">
import { useVModel } from '@vueuse/core'
import { FieldControl, Primitive, injectFieldRootContext, useForwardExpose } from 'reka-ui'
import { computed, normalizeClass, useAttrs } from 'vue'
import { input, inputAdornment } from '../../../theme/input.js'
import { useNwFieldControl, withoutFieldWiring } from '../field/useNwFieldControl.js'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<NwInputProps>(), { type: 'text' })
const emit = defineEmits<{ 'update:modelValue': [value: string | number] }>()
const model = useVModel(props, 'modelValue', emit, {
  passive: true,
  defaultValue: props.defaultValue ?? '',
})
const field = injectFieldRootContext(null)
const wiring = useNwFieldControl()
const attrs = useAttrs()
const bindings = computed(() => ({
  ...(field ? withoutFieldWiring(attrs, wiring.value) : attrs),
  ...(field ? { modelValue: model.value } : { value: model.value }),
  'aria-invalid': props.invalid || attrs['aria-invalid'] || undefined,
}))
const { forwardRef } = useForwardExpose()
function onInput(event: Event) {
  if (!field && event.target instanceof HTMLInputElement) model.value = event.target.value
}
</script>
<template>
  <div v-if="$slots['leading'] || $slots['trailing']" class="relative min-w-0">
    <span v-if="$slots['leading']" :class="inputAdornment({ side: 'leading' })"
      ><slot name="leading"
    /></span>
    <component
      :is="field ? FieldControl : Primitive"
      :ref="forwardRef"
      v-bind="bindings"
      as="input"
      :type="type"
      :class="
        input({
          size,
          leading: !!$slots['leading'],
          trailing: !!$slots['trailing'],
          class: normalizeClass(props.class),
        })
      "
      @input="onInput"
      @update:model-value="model = $event"
    />
    <span v-if="$slots['trailing']" :class="inputAdornment({ side: 'trailing' })"
      ><slot name="trailing"
    /></span>
  </div>
  <component
    :is="field ? FieldControl : Primitive"
    v-else
    :ref="forwardRef"
    v-bind="bindings"
    as="input"
    :type="type"
    :class="input({ size, class: normalizeClass(props.class) })"
    @input="onInput"
    @update:model-value="model = $event"
  />
</template>
