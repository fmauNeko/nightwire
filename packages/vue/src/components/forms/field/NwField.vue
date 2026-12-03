<script lang="ts">
import type { FieldRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { FieldVariants } from '../../../theme/field.js'
import type { NwFieldControlAttrs } from './useNwFieldControl.js'
export interface NwFieldProps extends FieldRootProps {
  readonly class?: HTMLAttributes['class']
  readonly orientation?: FieldVariants['orientation']
  /** Renders an NwFieldLabel before the control. */
  readonly label?: string
  /** Renders an NwFieldDescription after the control. */
  readonly hint?: string
  /** Marks the field invalid and renders this message in an NwFieldError. */
  readonly error?: string
}
export interface NwFieldSlotProps {
  readonly invalid: boolean
  readonly errors: string[]
  /** Wiring for a control that does not join the field by itself; see useNwFieldControl. */
  readonly control: NwFieldControlAttrs
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { FieldRoot, useForwardExpose, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { field } from '../../../theme/field.js'
import FieldScope from './FieldScope.vue'
import NwFieldDescription from './NwFieldDescription.vue'
import NwFieldError from './NwFieldError.vue'
import NwFieldLabel from './NwFieldLabel.vue'

const props = defineProps<NwFieldProps>()
defineSlots<{ default?(props: NwFieldSlotProps): unknown }>()
const forwarded = useForwardProps(
  reactiveOmit(props, 'class', 'orientation', 'label', 'hint', 'error', 'invalid'),
)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <FieldRoot
    :ref="forwardRef"
    v-slot="scope"
    v-bind="forwarded"
    :invalid="invalid || Boolean(error) || undefined"
    :class="field({ orientation }).root({ class: normalizeClass(props.class) })"
    ><NwFieldLabel v-if="label">{{ label }}</NwFieldLabel
    ><FieldScope v-slot="{ control }"
      ><slot :invalid="scope.invalid" :errors="scope.errors" :control="control" /></FieldScope
    ><NwFieldDescription v-if="hint">{{ hint }}</NwFieldDescription
    ><NwFieldError v-if="error">{{ error }}</NwFieldError></FieldRoot
  >
</template>
