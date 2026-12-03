<script lang="ts">
import type { TagGroupItemProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwTagGroupItemProps extends TagGroupItemProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { TagGroupItem, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { tagGroup } from '../../../theme/tag-group.js'

const props = defineProps<NwTagGroupItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <TagGroupItem
    v-slot="scope"
    v-bind="forwarded"
    :class="tagGroup().item({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
  /></TagGroupItem>
</template>
