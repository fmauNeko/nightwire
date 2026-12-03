<script lang="ts">
import type { RadioGroupRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwOption } from '../../../types.js'
export interface NwRadioGroupProps extends RadioGroupRootProps {
  readonly class?: HTMLAttributes['class']
  /** Accessible name of the group. */
  readonly label?: string
  /** Renders one NwRadioGroupItem per option when the default slot is empty. */
  readonly options?: readonly NwOption[]
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { RadioGroupRoot, useForwardPropsEmits, type RadioGroupRootEmits } from 'reka-ui'
import { nextTick, normalizeClass } from 'vue'
import { radioGroup } from '../../../theme/radio-group.js'
import NwRadioGroupItem from './NwRadioGroupItem.vue'

const props = defineProps<NwRadioGroupProps>()
const emit = defineEmits<RadioGroupRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'label', 'options'), emit)
const arrows = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']
// Reka's roving focus moves between radios without checking them; a radio group selects on arrow keys.
async function selectFocusedRadio(event: KeyboardEvent) {
  if (props.disabled || !arrows.includes(event.key)) return
  const group = event.currentTarget
  await nextTick()
  const focused = document.activeElement
  if (
    group instanceof HTMLElement &&
    focused instanceof HTMLElement &&
    group.contains(focused) &&
    focused.getAttribute('role') === 'radio'
  )
    focused.click()
}
</script>
<template>
  <RadioGroupRoot
    v-slot="scope"
    v-bind="forwarded"
    :aria-label="label"
    :class="radioGroup({ orientation, class: normalizeClass(props.class) })"
    @keydown="selectFocusedRadio"
    ><slot v-bind="scope"
      ><NwRadioGroupItem
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :disabled="option.disabled"
        >{{ option.label }}</NwRadioGroupItem
      ></slot
    ></RadioGroupRoot
  >
</template>
