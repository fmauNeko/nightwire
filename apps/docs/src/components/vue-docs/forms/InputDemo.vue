<script setup lang="ts">
import { ref, useId } from 'vue'
import { NwInput, NwLabel, NwProvider } from '@nightwire/vue'
const id = useId()
const handle = ref<string | number>('nightowl')
</script>

<template>
  <NwProvider>
    <div class="w-full max-w-sm space-y-2">
      <NwLabel :for="id">Operator handle</NwLabel>
      <NwInput :id="id" v-model="handle" autocomplete="nickname">
        <template #leading>@</template>
      </NwInput>
      <p class="text-sm text-fg-muted">Signed as: @{{ handle }}</p>
    </div>
  </NwProvider>
</template>
