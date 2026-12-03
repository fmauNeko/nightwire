<script setup lang="ts">
import { ref } from 'vue'
import {
  NwBadge,
  NwButton,
  NwCard,
  NwCardContent,
  NwCardDescription,
  NwCardFooter,
  NwCardHeader,
  NwCardTitle,
  NwProvider,
} from '@nightwire/vue'

const plans = [
  { id: 'edge', name: 'Edge relay', price: '$12 / mo', detail: 'One region, 10k requests a day.' },
  { id: 'mesh', name: 'Mesh relay', price: '$48 / mo', detail: 'Every region, failover, metrics.' },
] as const
const chosen = ref<string>('edge')
</script>

<template>
  <NwProvider>
    <div class="grid w-full gap-4 sm:grid-cols-2">
      <NwCard
        v-for="plan in plans"
        :key="plan.id"
        :selected="chosen === plan.id"
        :cut="plan.id === 'mesh'"
        :wire="plan.id === 'mesh'"
      >
        <NwCardHeader>
          <NwCardTitle>{{ plan.name }}</NwCardTitle>
          <NwCardDescription>{{ plan.detail }}</NwCardDescription>
        </NwCardHeader>
        <NwCardContent>
          <span class="font-mono text-lg text-fg">{{ plan.price }}</span>
        </NwCardContent>
        <NwCardFooter>
          <NwButton
            size="sm"
            :variant="chosen === plan.id ? 'solid' : 'outline'"
            :aria-pressed="chosen === plan.id"
            @click="chosen = plan.id"
            >{{ chosen === plan.id ? 'Selected' : 'Choose' }}</NwButton
          >
          <NwBadge v-if="plan.id === 'mesh'" intent="secondary">Popular</NwBadge>
        </NwCardFooter>
      </NwCard>
      <NwCard variant="glass" class="sm:col-span-2">
        <NwCardContent class="text-fg-muted">Glass card: blurred translucent fill.</NwCardContent>
      </NwCard>
    </div>
  </NwProvider>
</template>
