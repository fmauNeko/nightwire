<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { computed } from 'vue'
import {
  StepperRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type StepperRootProps,
  type StepperRootEmits,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { intents } from '../../../theme/shared.js'
import { stepper } from '../../../theme/stepper.js'
import type { NwIntent } from '../../../types.js'
import NwStepperItem from './NwStepperItem.vue'
import NwStepperTrigger from './NwStepperTrigger.vue'
import NwStepperIndicator from './NwStepperIndicator.vue'
import NwStepperTitle from './NwStepperTitle.vue'
import NwStepperDescription from './NwStepperDescription.vue'
import NwStepperSeparator from './NwStepperSeparator.vue'
export interface NwStepperEntry {
  readonly title: string
  readonly description?: string
  readonly disabled?: boolean
}
export interface NwStepperProps extends StepperRootProps {
  class?: HTMLAttributes['class']
  intent?: NwIntent
  /** Renders one step per entry; a string is a title without description. */
  items?: readonly (string | NwStepperEntry)[]
}
const props = withDefaults(defineProps<NwStepperProps>(), { intent: 'primary' })
const emits = defineEmits<StepperRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'intent', 'items'), emits)
const { forwardRef } = useForwardExpose()
const entries = computed(() =>
  props.items?.map((entry): NwStepperEntry =>
    typeof entry === 'string' ? { title: entry } : entry,
  ),
)
</script>
<template>
  <StepperRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(stepper().root(), intents[intent], props.class)"
  >
    <template v-if="entries">
      <NwStepperItem
        v-for="(entry, index) in entries"
        :key="index"
        :step="index + 1"
        :disabled="entry.disabled"
      >
        <NwStepperTrigger
          ><NwStepperIndicator /><NwStepperTitle as="span">{{
            entry.title
          }}</NwStepperTitle></NwStepperTrigger
        >
        <NwStepperDescription v-if="entry.description">{{
          entry.description
        }}</NwStepperDescription>
        <NwStepperSeparator v-if="index < entries.length - 1" />
      </NwStepperItem>
    </template>
    <slot v-else v-bind="slotProps" />
  </StepperRoot>
</template>
