<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { NwKbdSize } from '../../../theme/kbd.js'

export interface NwKeyHintProps {
  readonly class?: HTMLAttributes['class']
  /** Keys of the combination, e.g. `['Ctrl', 'K']`. */
  readonly keys: readonly string[]
  /** Action the keys trigger. */
  readonly label?: string
  readonly size?: NwKbdSize
  readonly highlight?: boolean
  readonly disabled?: boolean
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { keyHint } from '../../../theme/key-hint.js'
import { cn } from '../../../utils/cn.js'
import NwKbd from './NwKbd.vue'

const props = defineProps<NwKeyHintProps>()
const ui = computed(() => keyHint({ disabled: props.disabled }))
</script>

<template>
  <span :class="cn(ui.base(), props.class)" :aria-disabled="disabled ? 'true' : undefined">
    <span :class="ui.keys()">
      <template v-for="(key, index) in keys" :key="`${index}-${key}`">
        <span v-if="index > 0" :class="ui.plus()" aria-hidden="true">+</span>
        <NwKbd :size="size" :highlight="highlight && !disabled" :class="ui.key()">{{ key }}</NwKbd>
      </template>
    </span>
    <span v-if="label || $slots['default']"
      ><slot>{{ label }}</slot></span
    >
  </span>
</template>
