<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompletePortal,
  AutocompleteContent,
  AutocompleteViewport,
  useForwardPropsEmits,
  useForwardExpose,
  type ComboboxContentProps as AutocompleteContentProps,
  type ComboboxContentEmits as AutocompleteContentEmits,
  type ComboboxPortalProps as AutocompletePortalProps,
} from 'reka-ui'
import { autocomplete } from '../../../theme/autocomplete.js'

export interface NwAutocompleteContentProps extends AutocompleteContentProps {
  readonly class?: HTMLAttributes['class']
  readonly portalProps?: AutocompletePortalProps
}
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<NwAutocompleteContentProps>(), {
  position: 'popper',
  sideOffset: 4,
  align: 'start',
})
const emits = defineEmits<AutocompleteContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'portalProps'), emits)
const ui = autocomplete()
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompletePortal v-bind="props.portalProps"
    ><AutocompleteContent
      :ref="forwardRef"
      v-bind="{ ...forwarded, ...$attrs }"
      :class="ui.content({ class: normalizeClass(props.class) })"
      ><AutocompleteViewport :class="ui.viewport()"
        ><slot /></AutocompleteViewport></AutocompleteContent
  ></AutocompletePortal>
</template>
