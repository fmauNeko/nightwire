<script lang="ts">
import type { TagGroupRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwTagGroupProps extends TagGroupRootProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { TagGroupRoot, useForwardPropsEmits, type TagGroupRootEmits } from 'reka-ui'
import { getCurrentInstance, normalizeClass } from 'vue'
import { tagGroup } from '../../../theme/tag-group.js'

const props = defineProps<NwTagGroupProps>()
const emit = defineEmits<TagGroupRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emit)
// TagGroupRoot makes its tags removable only when a remove listener is present.
const instance = getCurrentInstance()
</script>
<template>
  <TagGroupRoot
    v-slot="scope"
    v-bind="forwarded"
    :on-remove="instance?.vnode.props?.['onRemove'] ? forwarded.onRemove : undefined"
    :class="tagGroup().root({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
  /></TagGroupRoot>
</template>
