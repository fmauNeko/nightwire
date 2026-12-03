<script lang="ts">
import type { FormRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { FormVariants } from '../../../theme/form.js'
export interface NwFormProps extends FormRootProps {
  readonly class?: HTMLAttributes['class']
  readonly layout?: FormVariants['layout']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { FormRoot, useForwardExpose, useForwardPropsEmits, type FormRootEmits } from 'reka-ui'
import { getCurrentInstance, normalizeClass } from 'vue'
import { form } from '../../../theme/form.js'

const props = defineProps<NwFormProps>()
const emit = defineEmits<FormRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'layout'), emit)
const { forwardRef } = useForwardExpose()
// FormRoot lets a native submit through only when nobody listens to formSubmit.
const instance = getCurrentInstance()
</script>
<template>
  <FormRoot
    :ref="forwardRef"
    v-bind="forwarded"
    :on-form-submit="instance?.vnode.props?.['onFormSubmit'] ? forwarded.onFormSubmit : undefined"
    :class="form({ layout, class: normalizeClass(props.class) })"
    ><slot
  /></FormRoot>
</template>
