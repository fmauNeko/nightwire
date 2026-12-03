<script setup lang="ts">
import { ref } from 'vue'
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

const open = ref(false)
const answer = ref('No decision yet')
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-4">
      <NwDialog v-model:open="open">
        <NwDialogTrigger as-child>
          <NwButton>Review failover</NwButton>
        </NwDialogTrigger>
        <NwDialogContent>
          <NwDialogHeader>
            <NwDialogTitle>Fail over relay fra-02</NwDialogTitle>
            <NwDialogDescription
              >Traffic moves to ams-01 while fra-02 drains its sessions.</NwDialogDescription
            >
          </NwDialogHeader>
          <NwDialogBody>
            <p class="text-fg-muted">
              312 sessions reconnect within 40 seconds. Latency for eu-central rises by about 9 ms
              until fra-02 is back.
            </p>
          </NwDialogBody>
          <NwDialogFooter>
            <NwDialogClose as-child>
              <NwButton variant="ghost" intent="neutral" @click="answer = 'Postponed'"
                >Postpone</NwButton
              >
            </NwDialogClose>
            <NwDialogClose as-child>
              <NwButton @click="answer = 'Failover started'">Start failover</NwButton>
            </NwDialogClose>
          </NwDialogFooter>
        </NwDialogContent>
      </NwDialog>
      <output class="text-sm text-fg-muted">{{ answer }}</output>
    </div>
  </NwProvider>
</template>
