<script setup lang="ts">
import { toastSlots } from '../../../theme/toast.js'
import { X } from '@lucide/vue'
import { ToastRoot, ToastTitle, ToastDescription, ToastClose } from 'reka-ui'
import { interactive, surfaceStyle } from '../../../theme/shared.js'
import type { NwToastMessage } from '../../../types.js'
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
    :class="[toastSlots.root, surfaceStyle({ intent, variant: 'soft', size: 'sm' })]"
  >
    <div :class="toastSlots.body">
      <ToastTitle :class="toastSlots.title">{{ title }}</ToastTitle>
      <ToastDescription v-if="description" :class="toastSlots.description">{{
        description
      }}</ToastDescription>
    </div>
    <ToastClose
      :aria-label="closeLabel"
      :title="closeLabel"
      :class="[toastSlots.close, interactive]"
    >
      <X aria-hidden="true" :class="toastSlots.closeIcon" />
    </ToastClose>
  </ToastRoot>
</template>
