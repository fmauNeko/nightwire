<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { ref } from 'vue'
import {
  NwAlert,
  NwBadge,
  NwButton,
  NwButtonGroup,
  NwCard,
  NwCheckbox,
  NwChip,
  NwColorPicker,
  NwCombobox,
  NwField,
  NwIconButton,
  NwInput,
  NwInputGroup,
  NwLayout,
  NwRadioGroup,
  NwSelect,
  NwSlider,
  NwSwitch,
  NwTextarea,
} from '../../src/index.js'
import type { NwIntent, NwSize, NwVariant } from '../../src/index.js'

const intents: readonly NwIntent[] = [
  'primary',
  'secondary',
  'tertiary',
  'neutral',
  'info',
  'success',
  'warning',
  'danger',
]
const variants: readonly NwVariant[] = ['solid', 'soft', 'outline', 'ghost', 'link']
const sizes: readonly NwSize[] = ['xs', 'sm', 'md', 'lg']
const zones = [
  { value: 'arc', label: 'Arc' },
  { value: 'circuit', label: 'Circuit' },
  { value: 'ice', label: 'Ice', disabled: true },
]
const zone = ref('arc')
const color = ref('#848fff')
const swatches = [
  { value: '#848fff', label: 'Indigo' },
  { value: '#4aa9ff', label: 'Arc' },
  { value: '#4af374', label: 'Matrix' },
]
const attached = ref(true)
const level = ref([20, 70])
</script>
<template>
  <section id="actions" aria-labelledby="actions-title" class="grid gap-6">
    <h2 id="actions-title" class="font-display text-3xl font-semibold">Actions and forms</h2>
    <div class="grid gap-4">
      <h3 class="font-display text-xl font-semibold">Buttons and surfaces</h3>
      <NwLayout layout="cluster" aria-label="Button intents" role="group">
        <NwButton v-for="intent in intents" :key="intent" :intent="intent">{{ intent }}</NwButton>
      </NwLayout>
      <NwLayout layout="cluster" aria-label="Button variants" role="group">
        <NwButton v-for="variant in variants" :key="variant" :variant="variant">{{
          variant
        }}</NwButton>
        <NwButton cut wire glow="sm" variant="soft">Cut and wire</NwButton>
      </NwLayout>
      <NwLayout layout="cluster" aria-label="Button sizes and states" role="group">
        <NwButton v-for="size in sizes" :key="size" :size="size" variant="outline">{{
          size
        }}</NwButton>
        <NwButton disabled>Unavailable</NwButton>
        <NwButton loading>Connecting</NwButton>
        <NwButtonGroup label="Queue actions">
          <NwIconButton label="Attach filter" variant="soft" @click="attached = true"
            ><Plus class="size-4" aria-hidden="true"
          /></NwIconButton>
          <NwButton intent="neutral" variant="outline" @click="attached = false">Reset</NwButton>
        </NwButtonGroup>
      </NwLayout>
      <NwLayout layout="cluster">
        <NwBadge intent="success">Connected</NwBadge>
        <NwChip
          v-if="attached"
          intent="info"
          remove-label="Remove Arc filter"
          @remove="attached = false"
          >Arc filter</NwChip
        >
      </NwLayout>
      <NwLayout layout="grid">
        <NwCard cut wire>
          <template #header><strong>Endpoint</strong></template>
          <p>Inbound traffic is routed through Arc.</p>
        </NwCard>
        <NwAlert title="Endpoint not responding" intent="danger"
          >Check the address and try again.</NwAlert
        >
      </NwLayout>
    </div>
    <div class="grid gap-4">
      <h3 class="font-display text-xl font-semibold">Form controls</h3>
      <NwLayout layout="grid" class="items-start">
        <NwField v-slot="{ control }" label="Endpoint" hint="Use the host name only." required>
          <NwInputGroup>
            <template #start>https://</template>
            <NwInput v-bind="control" placeholder="node.example" />
          </NwInputGroup>
        </NwField>
        <NwField
          v-slot="{ control }"
          label="Notes"
          error="Enter a reason for changing this endpoint."
        >
          <NwTextarea v-bind="control" :rows="2" />
        </NwField>
        <NwField v-slot="{ control }" label="Routing zone">
          <NwSelect v-bind="control" v-model="zone" :options="zones" />
        </NwField>
        <NwField v-slot="{ control }" label="Find a zone">
          <NwCombobox v-bind="control" :options="zones" />
        </NwField>
        <NwColorPicker v-model="color" label="Marker color" :swatches="swatches" />
        <div class="grid gap-1">
          <span class="text-sm font-semibold">Alert range</span>
          <NwSlider
            v-model="level"
            label="Alert range"
            :thumb-labels="['Minimum alert level', 'Maximum alert level']"
          />
          <span class="text-sm tabular-nums text-fg-muted">{{ level.join(' – ') }}</span>
        </div>
      </NwLayout>
      <NwLayout layout="cluster">
        <NwCheckbox label="Mirror traffic" />
        <NwCheckbox label="Some endpoints selected" model-value="indeterminate" />
        <NwCheckbox label="Keep logs" disabled />
        <NwSwitch label="Automatic retry" />
        <NwSwitch label="Maintenance mode" :model-value="true" disabled />
      </NwLayout>
      <NwRadioGroup
        v-model="zone"
        orientation="horizontal"
        label="Default routing zone"
        :options="zones"
      />
    </div>
  </section>
</template>
