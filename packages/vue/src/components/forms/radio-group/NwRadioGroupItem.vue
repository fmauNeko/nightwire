<script lang="ts">
import type { RadioGroupItemProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { RadioGroupItemVariants } from '../../../theme/radio-group.js'
export interface NwRadioGroupItemProps extends RadioGroupItemProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: RadioGroupItemVariants['size']
  readonly intent?: RadioGroupItemVariants['intent']
  readonly invalid?: boolean
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import {
  Label,
  RadioGroupIndicator,
  RadioGroupItem,
  useForwardPropsEmits,
  useId,
  type RadioGroupItemEmits,
} from 'reka-ui'
import { computed, normalizeClass } from 'vue'
import { radioGroupItem } from '../../../theme/radio-group.js'

defineOptions({ inheritAttrs: false })
const props = defineProps<NwRadioGroupItemProps>()
const emit = defineEmits<RadioGroupItemEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'intent', 'invalid', 'id'),
  emit,
)
const id = useId(props.id, 'nw-radio')
const ui = computed(() => radioGroupItem({ size: props.size, intent: props.intent }))
</script>
<template>
  <div :class="ui.choice()">
    <RadioGroupItem
      :id="id"
      v-bind="{ ...$attrs, ...forwarded }"
      :aria-invalid="invalid || undefined"
      :class="ui.base({ class: normalizeClass(props.class) })"
      ><RadioGroupIndicator :class="ui.indicator()" /></RadioGroupItem
    ><Label v-if="$slots['default'] || $slots['label']" :for="id" :class="ui.label()"
      ><slot name="label"><slot /></slot
    ></Label>
  </div>
</template>
