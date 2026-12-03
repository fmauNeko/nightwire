<script setup lang="ts">
import {
  NwCheckbox,
  NwCheckboxGroup,
  NwRadioGroup,
  NwRadioGroupItem,
  NwSwitch,
} from '../../../src/components/forms/index.js'

const sizes = ['sm', 'md', 'lg'] as const
const intents = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'] as const
const zones = [
  { value: 'arc', label: 'Arc' },
  { value: 'circuit', label: 'Circuit' },
  { value: 'ice', label: 'Ice', disabled: true },
]
</script>
<template>
  <section id="forms-checkbox" aria-labelledby="forms-checkbox-title" class="grid gap-5">
    <h3 id="forms-checkbox-title" class="font-display text-xl font-semibold">
      Checkbox and checkbox group
    </h3>
    <div class="flex flex-wrap items-center gap-6">
      <NwCheckbox
        v-for="size in sizes"
        :key="size"
        :size="size"
        :default-value="true"
        :label="`Size ${size}`"
      />
      <NwCheckbox
        v-for="intent in intents"
        :key="intent"
        :intent="intent"
        :default-value="true"
        :label="intent"
      />
    </div>
    <div class="flex flex-wrap items-center gap-6">
      <NwCheckbox default-value="indeterminate" label="Some endpoints" />
      <NwCheckbox invalid label="Invalid" />
      <NwCheckbox disabled label="Disabled" />
      <NwCheckbox disabled :default-value="true" label="Disabled checked" />
    </div>
    <NwCheckboxGroup :default-value="['logs']" orientation="horizontal" aria-label="Telemetry">
      <NwCheckbox value="logs" label="Logs" />
      <NwCheckbox value="metrics" label="Metrics" />
      <NwCheckbox value="traces" label="Traces" />
    </NwCheckboxGroup>
  </section>
  <section id="forms-radio-group" aria-labelledby="forms-radio-group-title" class="grid gap-5">
    <h3 id="forms-radio-group-title" class="font-display text-xl font-semibold">Radio group</h3>
    <div class="grid gap-6 sm:grid-cols-3">
      <NwRadioGroup v-for="size in sizes" :key="size" default-value="arc" :label="`Zone ${size}`">
        <NwRadioGroupItem value="arc" :size="size">Arc {{ size }}</NwRadioGroupItem>
        <NwRadioGroupItem value="circuit" :size="size">Circuit</NwRadioGroupItem>
        <NwRadioGroupItem value="locked" :size="size" disabled>Locked</NwRadioGroupItem>
      </NwRadioGroup>
    </div>
    <NwRadioGroup default-value="secondary" orientation="horizontal" label="Radio intents">
      <NwRadioGroupItem v-for="intent in intents" :key="intent" :value="intent" :intent="intent">{{
        intent
      }}</NwRadioGroupItem>
      <NwRadioGroupItem value="invalid" invalid>Invalid</NwRadioGroupItem>
    </NwRadioGroup>
    <NwRadioGroup
      default-value="arc"
      orientation="horizontal"
      label="Default routing zone"
      :options="zones"
    />
  </section>
  <section id="forms-switch" aria-labelledby="forms-switch-title" class="grid gap-5">
    <h3 id="forms-switch-title" class="font-display text-xl font-semibold">Switch</h3>
    <div class="flex flex-wrap items-center gap-6">
      <NwSwitch
        v-for="size in sizes"
        :key="size"
        :size="size"
        :default-value="true"
        :label="`Size ${size}`"
      />
      <NwSwitch
        v-for="intent in intents"
        :key="intent"
        :intent="intent"
        :default-value="true"
        :label="intent"
      />
      <NwSwitch disabled label="Disabled" />
      <NwSwitch disabled :default-value="true" label="Maintenance mode" />
    </div>
  </section>
</template>
