<script setup lang="ts">
import { toasterSlots } from '../../../theme/toaster.js'
import { ToastPortal, ToastViewport } from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { useToast } from '../toast/useToast.js'
import NwToast from '../toast/NwToast.vue'

defineProps<{ readonly label?: string }>()
const { messages, dismiss } = useToast()
const theme = useThemeAttrs()
</script>
<template>
  <NwToast
    v-for="{ id, title, description, intent, duration } in messages"
    :key="id"
    :title="title"
    :description="description"
    :intent="intent"
    :duration="duration"
    @update:open="
      (open) => {
        if (!open) dismiss(id)
      }
    "
  />
  <ToastPortal>
    <ToastViewport v-bind="theme" :label="label" :class="toasterSlots.viewport" />
  </ToastPortal>
</template>
