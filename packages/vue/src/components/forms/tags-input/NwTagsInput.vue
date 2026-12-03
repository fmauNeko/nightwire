<script lang="ts">
import type { TagsInputRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { TagsInputVariants } from '../../../theme/tags-input.js'
export interface NwTagsInputProps<
  T extends string | number | bigint | Record<string, unknown> = string,
> extends TagsInputRootProps<T> {
  readonly class?: HTMLAttributes['class']
  readonly size?: TagsInputVariants['size']
}
</script>
<script
  setup
  lang="ts"
  generic="T extends string | number | bigint | Record<string, unknown> = string"
>
import { reactiveOmit } from '@vueuse/core'
import { TagsInputRoot, useForwardPropsEmits, type TagsInputRootEmits } from 'reka-ui'
import { normalizeClass } from 'vue'
import { tagsInput } from '../../../theme/tags-input.js'

const props = defineProps<NwTagsInputProps<T>>()
const emit = defineEmits<TagsInputRootEmits<T>>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size'), emit)
</script>
<template>
  <TagsInputRoot
    v-slot="scope"
    v-bind="forwarded"
    :class="tagsInput({ size }).root({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
  /></TagsInputRoot>
</template>
