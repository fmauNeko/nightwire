<script setup lang="ts">
import { ref } from 'vue'
import {
  NwDialog,
  NwDialogBody,
  NwDialogClose,
  NwDialogContent,
  NwDialogDescription,
  NwDialogFooter,
  NwDialogHeader,
  NwDialogTitle,
  NwDialogTrigger,
  type NwDialogContentProps,
} from '../../../src/components/overlays/index.js'

withDefaults(
  defineProps<{
    size?: NwDialogContentProps['size']
    showClose?: boolean
    closeLabel?: string
  }>(),
  { showClose: true },
)

const open = ref(false)
</script>

<template>
  <NwDialog v-model:open="open">
    <NwDialogTrigger>Edit endpoint</NwDialogTrigger>
    <NwDialogContent :size="size" :show-close="showClose" :close-label="closeLabel">
      <NwDialogHeader>
        <NwDialogTitle>Endpoint settings</NwDialogTitle>
        <NwDialogDescription>Route traffic through the Arc relay.</NwDialogDescription>
      </NwDialogHeader>
      <NwDialogBody>
        <label>Hostname <input type="text" name="hostname" /></label>
      </NwDialogBody>
      <NwDialogFooter>
        <NwDialogClose>Discard</NwDialogClose>
        <button type="button">Save</button>
      </NwDialogFooter>
    </NwDialogContent>
  </NwDialog>
  <output aria-label="Dialog state">{{ open ? 'open' : 'closed' }}</output>
</template>
