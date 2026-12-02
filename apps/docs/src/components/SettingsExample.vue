<script setup lang="ts">
import { NwBadge, NwField, NwInput, NwProvider, NwSwitch } from '@nightwire/vue'
import { ref } from 'vue'

const endpoint = ref('')
const notifications = ref(false)
</script>

<template>
  <NwProvider class="grid gap-4">
    <NwField v-slot="{ control }" label="Endpoint" hint="Enter a host name without a protocol.">
      <NwInput v-model="endpoint" v-bind="control" />
    </NwField>
    <div class="flex flex-wrap items-center gap-3">
      <NwSwitch v-model="notifications" label="Notifications" />
      <NwBadge :intent="notifications ? 'success' : 'neutral'" variant="soft" role="status">
        {{ notifications ? 'On' : 'Off' }}
      </NwBadge>
    </div>
  </NwProvider>
</template>
