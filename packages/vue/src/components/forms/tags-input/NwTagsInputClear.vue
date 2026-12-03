<script lang="ts">
import type { TagsInputClearProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwTagsInputClearProps extends TagsInputClearProps {
  readonly class?: HTMLAttributes['class']
  /** Accessible name of the control. */
  readonly label?: string
}
</script>
<script setup lang="ts">
import { X } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { TagsInputClear, useForwardProps, injectTagsInputRootContext } from 'reka-ui'
import { normalizeClass } from 'vue'
import { tagsInput } from '../../../theme/tags-input.js'

const props = withDefaults(defineProps<NwTagsInputClearProps>(), { label: 'Clear tags' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const root = injectTagsInputRootContext()
</script>
<template>
  <TagsInputClear
    v-bind="forwarded"
    :disabled="root.disabled.value"
    :aria-label="label"
    :class="tagsInput().clear({ class: normalizeClass(props.class) })"
    ><slot><X aria-hidden="true" /></slot
  ></TagsInputClear>
</template>
