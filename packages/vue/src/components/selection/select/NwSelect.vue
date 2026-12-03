<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  SelectRoot,
  injectFieldRootContext,
  useForwardPropsEmits,
  type SelectRootProps,
  type SelectRootEmits,
} from 'reka-ui'

export interface NwSelectProps extends SelectRootProps {
  readonly class?: HTMLAttributes['class']
}
defineOptions({ inheritAttrs: false })
const props = defineProps<NwSelectProps>()
const emits = defineEmits<SelectRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'name'), emits)
const field = injectFieldRootContext(null)
const name = computed(() => props.name ?? field?.name.value)
const disabled = computed(() => props.disabled || field?.disabled.value)
</script>
<template>
  <!-- Reka's named Select renders a BubbleSelect; the empty name disables that native popup path,
    including inside NwField, and the mirrored inputs below carry the form value instead. -->
  <SelectRoot v-slot="state" v-bind="forwarded" name="">
    <slot v-bind="state" />
    <template v-if="name">
      <input
        v-for="(value, index) in Array.isArray(state.modelValue)
          ? state.modelValue
          : [state.modelValue]"
        :key="index"
        type="hidden"
        :name="name"
        :value="value == null ? '' : String(value)"
        :disabled="disabled"
      />
    </template>
  </SelectRoot>
</template>
