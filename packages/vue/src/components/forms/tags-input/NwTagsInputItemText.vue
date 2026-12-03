<script lang="ts">
import type { TagsInputItemTextProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwTagsInputItemTextProps extends TagsInputItemTextProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { TagsInputItemText, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { tagsInput } from '../../../theme/tags-input.js'

const props = defineProps<NwTagsInputItemTextProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <TagsInputItemText
    v-bind="forwarded"
    :class="tagsInput().text({ class: normalizeClass(props.class) })"
    ><slot v-if="$slots['default']"
  /></TagsInputItemText>
</template>
