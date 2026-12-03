<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  SelectPortal,
  SelectContent,
  SelectViewport,
  useForwardPropsEmits,
  useForwardExpose,
  type SelectContentProps,
  type SelectContentEmits,
  type SelectPortalProps,
} from 'reka-ui'
import { select } from '../../../theme/select.js'
import NwSelectScrollUpButton from './NwSelectScrollUpButton.vue'
import NwSelectScrollDownButton from './NwSelectScrollDownButton.vue'

export interface NwSelectContentProps extends SelectContentProps {
  readonly class?: HTMLAttributes['class']
  readonly portalProps?: SelectPortalProps
}
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<NwSelectContentProps>(), {
  position: 'popper',
  sideOffset: 4,
})
const emits = defineEmits<SelectContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'portalProps'), emits)
const ui = select()
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SelectPortal v-bind="props.portalProps">
    <SelectContent
      :ref="forwardRef"
      v-bind="{ ...forwarded, ...$attrs }"
      :class="
        ui.content({
          class: [
            props.position === 'popper' &&
              'min-w-(--reka-select-trigger-width) max-h-(--reka-select-content-available-height)',
            normalizeClass(props.class),
          ],
        })
      "
    >
      <NwSelectScrollUpButton />
      <SelectViewport :class="ui.viewport()"><slot /></SelectViewport>
      <NwSelectScrollDownButton />
    </SelectContent>
  </SelectPortal>
</template>
