<script lang="ts">
import type { SliderRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { SliderVariants } from '../../../theme/slider.js'
export interface NwSliderProps extends SliderRootProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: SliderVariants['size']
  /** Accessible name of each thumb, in order. */
  readonly thumbLabels?: readonly string[]
  /** Names an unnamed thumb; a range numbers its thumbs after it. */
  readonly label?: string
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import {
  SliderRange,
  SliderRoot,
  SliderThumb,
  SliderTrack,
  useForwardPropsEmits,
  type SliderRootEmits,
} from 'reka-ui'
import { computed, normalizeClass } from 'vue'
import { slider } from '../../../theme/slider.js'

const props = defineProps<NwSliderProps>()
const emit = defineEmits<SliderRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'thumbLabels', 'label'),
  emit,
)
const ui = computed(() => slider({ size: props.size }))
function thumbLabel(index: number, count: number) {
  const named = props.thumbLabels?.[index]
  if (named) return named
  if (!props.label) return `Value ${index + 1}`
  return count > 1 ? `${props.label} ${index + 1}` : props.label
}
</script>
<template>
  <SliderRoot
    v-slot="scope"
    v-bind="forwarded"
    :class="ui.root({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
      ><SliderTrack :class="ui.track()"><SliderRange :class="ui.range()" /></SliderTrack
      ><SliderThumb
        v-for="(_, index) in scope.modelValue ?? [0]"
        :key="index"
        :aria-label="thumbLabel(index, scope.modelValue?.length ?? 1)"
        :class="ui.thumb()" /></slot
  ></SliderRoot>
</template>
