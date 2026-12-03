<script setup lang="ts">
import { ref } from 'vue'
import { NwPinInput, NwPinInputInput, NwProvider } from '@nightwire/vue'
const code = ref<string[]>([])
const complete = ref(false)
</script>

<template>
  <NwProvider>
    <div class="grid gap-3">
      <NwPinInput
        v-model="code"
        aria-label="Pairing code"
        placeholder="-"
        otp
        @update:model-value="complete = false"
        @complete="complete = true"
      >
        <NwPinInputInput
          v-for="index in 4"
          :key="index"
          :index="index - 1"
          :aria-label="`Pairing code digit ${index}`"
        />
      </NwPinInput>
      <p class="m-0 text-sm text-fg-muted" role="status">
        {{
          complete ? `Pairing with code ${code.join('')}` : 'Enter the code shown on the device.'
        }}
      </p>
    </div>
  </NwProvider>
</template>
