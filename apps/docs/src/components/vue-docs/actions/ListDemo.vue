<script setup lang="ts">
import { ref } from 'vue'
import { NwButton, NwList, NwProvider } from '@nightwire/vue'
const ordered = ref(true)
const steps = ['Install @nightwire/vue', 'Import the stylesheet', 'Wrap the app in NwProvider']
</script>

<template>
  <NwProvider>
    <div class="flex w-full flex-col gap-3">
      <NwList :ordered="ordered" :items="steps" data-demo-result />
      <NwList>
        <li>Slot content works too: <strong>bold</strong> and links stay inline.</li>
      </NwList>
      <NwButton
        size="sm"
        variant="outline"
        intent="neutral"
        class="self-start"
        :aria-pressed="ordered"
        @click="ordered = !ordered"
        >Numbered</NwButton
      >
    </div>
  </NwProvider>
</template>
