<script setup lang="ts">
import { ref } from 'vue'
import {
  NwButton,
  NwProvider,
  NwStepper,
  NwStepperDescription,
  NwStepperIndicator,
  NwStepperItem,
  NwStepperSeparator,
  NwStepperTitle,
  NwStepperTrigger,
} from '@nightwire/vue'

const step = ref(2)
const stages = [
  { title: 'Provision', description: 'Allocate the node' },
  { title: 'Peer', description: 'Exchange keys' },
  { title: 'Go live', description: 'Announce routes' },
]
</script>

<template>
  <NwProvider>
    <NwStepper
      v-slot="{ nextStep, prevStep, isFirstStep, isLastStep }"
      v-model="step"
      aria-label="Node rollout"
      class="w-full flex-wrap"
    >
      <NwStepperItem v-for="(stage, index) in stages" :key="stage.title" :step="index + 1">
        <NwStepperTrigger>
          <NwStepperIndicator />
          <NwStepperTitle as="span">{{ stage.title }}</NwStepperTitle>
        </NwStepperTrigger>
        <NwStepperDescription>{{ stage.description }}</NwStepperDescription>
        <NwStepperSeparator v-if="index < stages.length - 1" />
      </NwStepperItem>
      <div class="flex w-full flex-wrap gap-3 pt-4">
        <NwButton variant="ghost" intent="neutral" :disabled="isFirstStep" @click="prevStep"
          >Previous</NwButton
        >
        <NwButton :disabled="isLastStep" @click="nextStep">Next stage</NwButton>
      </div>
    </NwStepper>
  </NwProvider>
</template>
