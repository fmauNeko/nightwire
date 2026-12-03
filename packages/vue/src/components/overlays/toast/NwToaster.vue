<script setup lang="ts">
import { computed, onBeforeUnmount, type Component, type HTMLAttributes } from 'vue'
import { CircleAlert, CircleCheck, Info, TriangleAlert } from '@lucide/vue'
import { ToastPortal, ToastViewport } from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { toast, type ToastVariants } from '../../../theme/toast.js'
import { cn } from '../../../utils/index.js'
import NwToast from './NwToast.vue'
import NwToastAction from './NwToastAction.vue'
import NwToastClose from './NwToastClose.vue'
import NwToastDescription from './NwToastDescription.vue'
import NwToastTitle from './NwToastTitle.vue'
import { useToastStore, type NwToastIntent } from './useToast.js'

export interface NwToasterProps {
  class?: HTMLAttributes['class']
  /** Screen corner or edge the stack docks to. @default 'bottom-right' */
  position?: ToastVariants['position']
  /** @default 'solid' */
  variant?: ToastVariants['variant']
  /** Accessible name of the region; `{hotkey}` is replaced by the focus shortcut. @default 'Notifications ({hotkey})' */
  label?: string
  /** Accessible name of every close button. @default 'Dismiss notification' */
  closeLabel?: string
}

const props = withDefaults(defineProps<NwToasterProps>(), {
  position: 'bottom-right',
  variant: 'solid',
  label: 'Notifications ({hotkey})',
  closeLabel: 'Dismiss notification',
})

/** Icons for the intents that carry a state; the others show only the intent bar. */
const intentIcons: Partial<Record<NwToastIntent, Component>> = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
}

const store = useToastStore()
const theme = useThemeAttrs()
const ui = computed(() => toast({ position: props.position }))

/** Warnings and errors interrupt screen readers; everything else waits its turn. */
function announceType(intent: NwToastIntent | undefined): 'foreground' | 'background' {
  return intent === 'danger' || intent === 'warning' ? 'foreground' : 'background'
}

function iconOf(item: { icon?: Component; intent?: NwToastIntent }): Component | undefined {
  return item.icon ?? intentIcons[item.intent ?? 'primary']
}

store.attach()
onBeforeUnmount(() => store.detach())
</script>

<template>
  <NwToast
    v-for="item in store.items.value"
    :key="item.id"
    :open="item.open"
    :intent="item.intent"
    :variant="variant"
    :type="announceType(item.intent)"
    :duration="item.duration"
    @update:open="store.setOpen(item.id, $event)"
  >
    <component
      :is="iconOf(item)"
      v-if="iconOf(item)"
      :class="toast({ intent: item.intent }).icon()"
      aria-hidden="true"
    />
    <div :class="ui.content()">
      <NwToastTitle>{{ item.title }}</NwToastTitle>
      <NwToastDescription v-if="item.description">{{ item.description }}</NwToastDescription>
    </div>
    <NwToastAction v-if="item.action" :alt-text="item.action.label" @click="item.action.onClick()">
      {{ item.action.label }}
    </NwToastAction>
    <NwToastClose :label="closeLabel" />
  </NwToast>
  <ToastPortal>
    <ToastViewport
      v-bind="theme"
      :label="label"
      :data-position="position"
      :class="cn(ui.viewport(), props.class)"
    />
  </ToastPortal>
</template>
