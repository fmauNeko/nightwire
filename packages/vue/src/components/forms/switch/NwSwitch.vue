<script lang="ts">
import type { SwitchRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { SwitchVariants } from '../../../theme/switch.js'
export interface NwSwitchProps extends SwitchRootProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: SwitchVariants['size']
  readonly intent?: SwitchVariants['intent']
  readonly invalid?: boolean
  /** Renders a visible label after the switch. */
  readonly label?: string
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import {
  SwitchRoot,
  SwitchThumb,
  useForwardExpose,
  useForwardPropsEmits,
  useId,
  type SwitchRootEmits,
} from 'reka-ui'
import { computed, normalizeClass } from 'vue'
import { switchTheme } from '../../../theme/switch.js'
import ChoiceLabel from '../choice-label/ChoiceLabel.vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<NwSwitchProps>()
const emit = defineEmits<SwitchRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'intent', 'invalid', 'label', 'id'),
  emit,
)
const id = useId(props.id, 'nw-switch')
const ui = computed(() => switchTheme({ size: props.size, intent: props.intent }))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ChoiceLabel :control="id" :label="label"
    ><SwitchRoot
      :id="id"
      :ref="forwardRef"
      v-bind="{ ...$attrs, ...forwarded }"
      :aria-invalid="invalid || undefined"
      :class="ui.base({ class: normalizeClass(props.class) })"
      ><SwitchThumb :class="ui.thumb()" /></SwitchRoot
  ></ChoiceLabel>
</template>
