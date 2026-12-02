<script setup lang="ts">
import { ToastPortal, ToastViewport } from 'reka-ui'
import { useThemeAttrs } from './context.js'
import { useToast } from './toast.js'
import NwToast from './NwToast.vue'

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
    <ToastViewport
      v-bind="theme"
      :label="label"
      class="pointer-events-none fixed end-4 bottom-4 z-(--nw-z-toast) flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-sm flex-col gap-2 overflow-auto text-fg"
    />
  </ToastPortal>
</template>
