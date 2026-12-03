<script lang="ts">
import type { TagGroupItemTextProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwTagGroupItemTextProps extends TagGroupItemTextProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { TagGroupItemText, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { tagGroup } from '../../../theme/tag-group.js'

const props = defineProps<NwTagGroupItemTextProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <TagGroupItemText
    v-bind="forwarded"
    :class="tagGroup().text({ class: normalizeClass(props.class) })"
    ><slot
  /></TagGroupItemText>
</template>
