<script setup lang="ts">
import { X } from '@lucide/vue'
import { ToastRoot, ToastTitle, ToastDescription, ToastClose } from 'reka-ui'
import { interactive, surfaceStyle } from './theme.js'
import type { NwToastMessage } from './toast.js'
withDefaults(defineProps<NwToastMessage & { readonly closeLabel?: string }>(), {
  intent: 'neutral',
  closeLabel: 'Dismiss notification',
})
const open = defineModel<boolean>('open', { default: true })
</script>
<template>
  <ToastRoot
    v-model:open="open"
    :duration="duration"
    :class="[
      'pointer-events-auto flex items-start justify-between gap-3 data-[swipe=move]:translate-x-(--reka-toast-swipe-move-x)',
      surfaceStyle({ intent, variant: 'soft', size: 'sm' }),
    ]"
  >
    <div class="grid min-w-0 gap-1">
      <ToastTitle class="font-semibold">{{ title }}</ToastTitle>
      <ToastDescription v-if="description" class="text-fg">{{ description }}</ToastDescription>
    </div>
    <ToastClose
      :aria-label="closeLabel"
      :title="closeLabel"
      :class="[
        'grid size-6 shrink-0 place-items-center rounded-sm hover:bg-panel-hover hover:text-fg',
        interactive,
      ]"
    >
      <X aria-hidden="true" class="size-4" />
    </ToastClose>
  </ToastRoot>
</template>
