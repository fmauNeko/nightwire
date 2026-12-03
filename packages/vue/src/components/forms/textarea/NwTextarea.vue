<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { TextareaVariants } from '../../../theme/textarea.js'
export interface NwTextareaProps {
  readonly class?: HTMLAttributes['class']
  readonly modelValue?: string | number
  readonly defaultValue?: string | number
  readonly size?: TextareaVariants['size']
  readonly invalid?: boolean
  /** Grows the textarea with its content instead of scrolling. */
  readonly autoResize?: boolean
}
</script>
<script setup lang="ts">
import { useVModel } from '@vueuse/core'
import { FieldControl, Primitive, injectFieldRootContext, useForwardExpose } from 'reka-ui'
import { computed, normalizeClass, onMounted, useAttrs, watch } from 'vue'
import { textarea } from '../../../theme/textarea.js'
import { useNwFieldControl, withoutFieldWiring } from '../field/useNwFieldControl.js'

defineOptions({ inheritAttrs: false })
const props = defineProps<NwTextareaProps>()
const emit = defineEmits<{ 'update:modelValue': [value: string | number] }>()
const model = useVModel(props, 'modelValue', emit, {
  passive: true,
  defaultValue: props.defaultValue ?? '',
})
const field = injectFieldRootContext(null)
const wiring = useNwFieldControl()
const attrs = useAttrs()
const bindings = computed(() => ({
  rows: 3,
  ...(field ? withoutFieldWiring(attrs, wiring.value) : attrs),
  ...(field ? { modelValue: model.value } : { value: model.value }),
  'aria-invalid': props.invalid || attrs['aria-invalid'] || undefined,
}))
const { forwardRef, currentElement } = useForwardExpose()
function resize() {
  const element = currentElement.value
  if (props.autoResize && element instanceof HTMLTextAreaElement) {
    element.style.height = 'auto'
    element.style.height = `${element.scrollHeight + element.offsetHeight - element.clientHeight}px`
  }
}
function onInput(event: Event) {
  if (!field && event.target instanceof HTMLTextAreaElement) model.value = event.target.value
  resize()
}
onMounted(resize)
watch([model, () => props.autoResize], resize, { flush: 'post' })
</script>
<template>
  <component
    :is="field ? FieldControl : Primitive"
    :ref="forwardRef"
    v-bind="bindings"
    as="textarea"
    :class="textarea({ size, autoResize, class: normalizeClass(props.class) })"
    @input="onInput"
    @update:model-value="model = $event"
  />
</template>
