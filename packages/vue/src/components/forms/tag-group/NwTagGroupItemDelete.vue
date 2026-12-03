<script lang="ts">
import type { TagGroupItemDeleteProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwTagGroupItemDeleteProps extends TagGroupItemDeleteProps {
  readonly class?: HTMLAttributes['class']
  /** Accessible name of the control. */
  readonly label?: string
}
</script>
<script setup lang="ts">
import { X } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { TagGroupItemDelete, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { tagGroup } from '../../../theme/tag-group.js'

const props = withDefaults(defineProps<NwTagGroupItemDeleteProps>(), { label: 'Remove' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <TagGroupItemDelete
    v-bind="forwarded"
    :aria-label="label"
    :class="tagGroup().delete({ class: normalizeClass(props.class) })"
    ><slot><X aria-hidden="true" /></slot
  ></TagGroupItemDelete>
</template>
