<script lang="ts">
import type { CheckboxRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { CheckboxVariants } from '../../../theme/checkbox.js'
export interface NwCheckboxProps extends CheckboxRootProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: CheckboxVariants['size']
  readonly intent?: CheckboxVariants['intent']
  readonly invalid?: boolean
  /** Renders a visible label after the box. */
  readonly label?: string
}
</script>
<script setup lang="ts">
import { Check, Minus } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import {
  CheckboxIndicator,
  CheckboxRoot,
  useForwardExpose,
  useForwardPropsEmits,
  useId,
  type CheckboxRootEmits,
} from 'reka-ui'
import { normalizeClass } from 'vue'
import { checkbox } from '../../../theme/checkbox.js'
import ChoiceLabel from '../choice-label/ChoiceLabel.vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<NwCheckboxProps>()
const emit = defineEmits<CheckboxRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'intent', 'invalid', 'label', 'id'),
  emit,
)
const id = useId(props.id, 'nw-checkbox')
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ChoiceLabel :control="id" :label="label"
    ><CheckboxRoot
      :id="id"
      :ref="forwardRef"
      v-slot="scope"
      v-bind="{ ...$attrs, ...forwarded }"
      :aria-invalid="invalid || undefined"
      :class="checkbox({ size, intent, class: normalizeClass(props.class) })"
      ><CheckboxIndicator class="relative z-2 grid place-content-center"
        ><slot v-bind="scope"
          ><Minus v-if="scope.state === 'indeterminate'" aria-hidden="true" /><Check
            v-else
            aria-hidden="true" /></slot></CheckboxIndicator></CheckboxRoot
  ></ChoiceLabel>
</template>
