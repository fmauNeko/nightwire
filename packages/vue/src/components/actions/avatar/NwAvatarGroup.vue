<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { NwAvatarSize } from '../../../theme/avatar.js'

export interface NwAvatarGroupProps {
  readonly class?: HTMLAttributes['class']
  /** Size of every avatar in the group that does not set its own. */
  readonly size?: NwAvatarSize
  /** Avatars shown before the `+N` overflow avatar. */
  readonly max?: number
  /** Accessible name of the group. */
  readonly label?: string
}
</script>

<script setup lang="ts">
import { Comment, Fragment, type VNode, computed, provide, useSlots } from 'vue'
import { avatar } from '../../../theme/avatar.js'
import { cn } from '../../../utils/cn.js'
import { AVATAR_GROUP_SIZE } from './context.js'
import NwAvatar from './NwAvatar.vue'
import NwAvatarFallback from './NwAvatarFallback.vue'

const props = defineProps<NwAvatarGroupProps>()
const slots = useSlots()
provide(
  AVATAR_GROUP_SIZE,
  computed(() => props.size),
)
const ui = computed(() => avatar({ size: props.size }))

function flatten(nodes: readonly VNode[]): VNode[] {
  return nodes.flatMap((node) => {
    if (node.type === Comment) return []
    if (node.type === Fragment && Array.isArray(node.children))
      return flatten(
        node.children.filter(
          (child): child is VNode =>
            typeof child === 'object' && child !== null && !Array.isArray(child),
        ),
      )
    return [node]
  })
}
const children = computed(() => flatten(slots['default']?.() ?? []))
const visible = computed(() =>
  props.max !== undefined && children.value.length > props.max
    ? children.value.slice(0, props.max)
    : children.value,
)
const overflow = computed(() => children.value.length - visible.value.length)
</script>

<template>
  <div
    role="group"
    :aria-label="label"
    :class="cn(ui.group(), props.class)"
    data-slot="avatar-group"
  >
    <component :is="node" v-for="(node, index) in visible" :key="index" />
    <NwAvatar v-if="overflow > 0" :class="ui.count()">
      <NwAvatarFallback class="bg-none"
        >+{{ overflow }}<span class="sr-only"> more</span></NwAvatarFallback
      >
    </NwAvatar>
  </div>
</template>
