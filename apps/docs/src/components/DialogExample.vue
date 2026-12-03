<script setup lang="ts">
import {
  NwButton,
  NwDialog,
  NwDialogBody,
  NwDialogClose,
  NwDialogContent,
  NwDialogDescription,
  NwDialogFooter,
  NwDialogHeader,
  NwDialogTitle,
  NwDialogTrigger,
  NwProvider,
} from '@nightwire/vue'
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <NwProvider>
    <NwDialog v-model:open="open">
      <NwDialogTrigger as-child>
        <NwButton variant="outline">Open dialog</NwButton>
      </NwDialogTrigger>
      <NwDialogContent>
        <NwDialogHeader>
          <NwDialogTitle>Connection details</NwDialogTitle>
          <NwDialogDescription
            >This example does not change or save a connection.</NwDialogDescription
          >
        </NwDialogHeader>
        <NwDialogBody>
          <p class="text-fg">Press Escape or use the Close button to return to the guide.</p>
        </NwDialogBody>
        <NwDialogFooter>
          <NwDialogClose as-child>
            <NwButton variant="ghost">Close</NwButton>
          </NwDialogClose>
        </NwDialogFooter>
      </NwDialogContent>
    </NwDialog>
  </NwProvider>
</template>
