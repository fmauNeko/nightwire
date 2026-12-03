<script lang="ts">
import type { TagsInputInputProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwTagsInputInputProps extends TagsInputInputProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { TagsInputInput, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { tagsInput } from '../../../theme/tags-input.js'

const props = defineProps<NwTagsInputInputProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <TagsInputInput
    v-bind="forwarded"
    :class="tagsInput().input({ class: normalizeClass(props.class) })"
    ><slot
  /></TagsInputInput>
</template>
