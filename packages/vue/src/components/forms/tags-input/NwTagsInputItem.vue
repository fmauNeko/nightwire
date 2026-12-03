<script lang="ts">
import type { TagsInputItemProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwTagsInputItemProps extends TagsInputItemProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { TagsInputItem, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { tagsInput } from '../../../theme/tags-input.js'

const props = defineProps<NwTagsInputItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <TagsInputItem
    v-bind="forwarded"
    :class="tagsInput().item({ class: normalizeClass(props.class) })"
    ><slot
  /></TagsInputItem>
</template>
