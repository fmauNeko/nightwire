<script setup lang="ts">
import { ref } from 'vue'
import { NwAvatar, NwButton, NwProvider, NwSkeleton } from '@nightwire/vue'
const loading = ref(true)
</script>

<template>
  <NwProvider>
    <div class="flex w-full max-w-sm flex-col gap-4">
      <div v-if="loading" class="flex items-center gap-4" data-demo-result="loading">
        <NwSkeleton shape="circle" />
        <div class="min-w-0 flex-1 space-y-2">
          <NwSkeleton shape="line" />
          <NwSkeleton shape="text" class="w-2/3" />
        </div>
      </div>
      <div v-else class="flex items-center gap-4" data-demo-result="loaded">
        <NwAvatar name="North relay" fallback="NR" />
        <div class="min-w-0 text-sm">
          <p class="m-0 font-semibold text-fg">North relay</p>
          <p class="m-0 text-fg-muted">12 ms · 99.98% uptime</p>
        </div>
      </div>
      <NwSkeleton shape="rect" :static="!loading" />
      <NwButton
        size="sm"
        variant="outline"
        intent="neutral"
        class="self-start"
        @click="loading = !loading"
        >{{ loading ? 'Show content' : 'Show placeholders' }}</NwButton
      >
    </div>
  </NwProvider>
</template>
