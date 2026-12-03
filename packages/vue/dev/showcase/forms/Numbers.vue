<script setup lang="ts">
import { ref } from 'vue'
import {
  NwLabel,
  NwNumberField,
  NwNumberFieldDecrement,
  NwNumberFieldIncrement,
  NwNumberFieldInput,
  NwPinInput,
  NwPinInputInput,
  NwSlider,
} from '../../../src/components/forms/index.js'

const sizes = ['sm', 'md', 'lg'] as const
const level = ref<number[] | undefined>([20, 70])
const pin = ref<string[]>([])
</script>
<template>
  <section id="forms-slider" aria-labelledby="forms-slider-title" class="grid gap-5">
    <h3 id="forms-slider-title" class="font-display text-xl font-semibold">Slider</h3>
    <div class="grid min-w-0 gap-8 sm:grid-cols-3">
      <div v-for="size in sizes" :key="size" class="grid gap-3">
        <NwLabel>Gain {{ size }}</NwLabel>
        <NwSlider :size="size" :default-value="[40]" :thumb-labels="[`Gain ${size}`]" />
      </div>
      <div class="grid gap-3">
        <NwLabel>Alert range {{ level?.join(' – ') }}</NwLabel>
        <NwSlider v-model="level" :thumb-labels="['Minimum alert level', 'Maximum alert level']" />
      </div>
      <div class="grid gap-3">
        <NwLabel>Disabled</NwLabel>
        <NwSlider disabled :default-value="[50]" label="Locked gain" />
      </div>
      <NwSlider orientation="vertical" :default-value="[60]" label="Vertical gain" />
    </div>
  </section>
  <section id="forms-number-field" aria-labelledby="forms-number-field-title" class="grid gap-5">
    <h3 id="forms-number-field-title" class="font-display text-xl font-semibold">Number field</h3>
    <div class="grid min-w-0 gap-6 sm:grid-cols-3">
      <div v-for="size in sizes" :key="size" class="grid gap-1.5">
        <NwLabel :for="`replicas-${size}`">Replicas {{ size }}</NwLabel>
        <NwNumberField
          :id="`replicas-${size}`"
          :size="size"
          :default-value="3"
          :min="1"
          :max="9"
          :label="`Replicas ${size}`"
        />
      </div>
      <NwNumberField label="Disabled replicas" :default-value="2" disabled />
      <NwNumberField label="Invalid replicas" :default-value="12" invalid />
      <NwNumberField label="Custom composition" :default-value="443">
        <NwNumberFieldInput aria-label="Port" /><NwNumberFieldDecrement /><NwNumberFieldIncrement />
      </NwNumberField>
    </div>
  </section>
  <section id="forms-pin-input" aria-labelledby="forms-pin-input-title" class="grid gap-5">
    <h3 id="forms-pin-input-title" class="font-display text-xl font-semibold">PIN input</h3>
    <div class="grid min-w-0 gap-6 sm:grid-cols-3">
      <div v-for="size in sizes" :key="size" class="grid gap-1.5">
        <NwLabel>Access code {{ size }}</NwLabel>
        <NwPinInput :aria-label="`Access code ${size}`" placeholder="·" otp>
          <NwPinInputInput v-for="index in 4" :key="index" :index="index - 1" :size="size" />
        </NwPinInput>
      </div>
      <div class="grid gap-1.5">
        <NwLabel>Masked</NwLabel>
        <NwPinInput v-model="pin" mask aria-label="Masked code">
          <NwPinInputInput v-for="index in 4" :key="index" :index="index - 1" />
        </NwPinInput>
      </div>
      <div class="grid gap-1.5">
        <NwLabel>Disabled</NwLabel>
        <NwPinInput disabled :default-value="['4', '2']" aria-label="Disabled code">
          <NwPinInputInput v-for="index in 4" :key="index" :index="index - 1" />
        </NwPinInput>
      </div>
    </div>
  </section>
</template>
