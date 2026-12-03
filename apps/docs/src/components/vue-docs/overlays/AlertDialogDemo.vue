<script setup lang="ts">
import { ref } from 'vue'
import {
  NwAlertDialog,
  NwAlertDialogAction,
  NwAlertDialogCancel,
  NwAlertDialogContent,
  NwAlertDialogDescription,
  NwAlertDialogFooter,
  NwAlertDialogHeader,
  NwAlertDialogTitle,
  NwAlertDialogTrigger,
  NwButton,
  NwProvider,
} from '@nightwire/vue'

const nodes = ref(4)
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-4">
      <NwAlertDialog>
        <NwAlertDialogTrigger as-child>
          <NwButton intent="danger" variant="outline" :disabled="nodes === 0"
            >Decommission node</NwButton
          >
        </NwAlertDialogTrigger>
        <NwAlertDialogContent intent="danger">
          <NwAlertDialogHeader>
            <NwAlertDialogTitle>Decommission edge node?</NwAlertDialogTitle>
            <NwAlertDialogDescription
              >Its keys are revoked and its routes are dropped. This cannot be
              undone.</NwAlertDialogDescription
            >
          </NwAlertDialogHeader>
          <NwAlertDialogFooter>
            <NwAlertDialogCancel>Keep node</NwAlertDialogCancel>
            <NwAlertDialogAction intent="danger" @click="nodes -= 1"
              >Decommission</NwAlertDialogAction
            >
          </NwAlertDialogFooter>
        </NwAlertDialogContent>
      </NwAlertDialog>
      <output class="text-sm text-fg-muted">{{ nodes }} edge nodes online</output>
    </div>
  </NwProvider>
</template>
