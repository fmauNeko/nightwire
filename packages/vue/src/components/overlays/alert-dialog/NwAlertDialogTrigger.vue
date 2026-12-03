<script setup lang="ts">
import { AlertDialogTrigger, useForwardProps, type AlertDialogTriggerProps } from 'reka-ui'

/** Unstyled: pass `as-child` to turn your own button into the trigger. */
export type NwAlertDialogTriggerProps = AlertDialogTriggerProps

const props = defineProps<NwAlertDialogTriggerProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <AlertDialogTrigger v-bind="forwarded">
    <slot />
  </AlertDialogTrigger>
</template>
