<script lang="ts">
import type { CheckboxGroupRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwCheckboxGroupProps extends CheckboxGroupRootProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { CheckboxGroupRoot, useForwardPropsEmits, type CheckboxGroupRootEmits } from 'reka-ui'
import { normalizeClass } from 'vue'
import { checkboxGroup } from '../../../theme/checkbox.js'

const props = defineProps<NwCheckboxGroupProps>()
const emit = defineEmits<CheckboxGroupRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emit)
</script>
<template>
  <CheckboxGroupRoot
    v-bind="forwarded"
    :class="checkboxGroup({ orientation, class: normalizeClass(props.class) })"
    ><slot
  /></CheckboxGroupRoot>
</template>
