<script setup lang="ts">
import { ref } from 'vue'
import type { Color } from 'reka-ui'
import {
  NwColorArea,
  NwColorAreaThumb,
  NwColorField,
  NwColorSlider,
  NwColorSwatch,
  NwColorSwatchPicker,
  NwColorSwatchPickerItem,
  NwColorPicker,
} from '../../src/index.js'

const marker = ref<string | Color>('#848fff')
const glow = ref<string | Color>('#ff47d899')
const signal = ref('#4bf677')
const presets = [
  { value: '#848fff', label: 'Indigo' },
  { value: '#cdc0ff', label: 'Iris' },
  { value: '#4bf677', label: 'Matrix' },
  { value: '#ff9845', label: 'Flare' },
  { value: '#4aa9ff', label: 'Arc' },
  { value: '#17edd5', label: 'Circuit' },
] as const
const channels = ['hue', 'saturation', 'lightness', 'alpha'] as const
</script>

<template>
  <section id="color" aria-labelledby="color-title" class="grid gap-6">
    <h2 id="color-title" class="font-display text-3xl font-semibold">Color</h2>

    <div class="grid gap-6">
      <h3 class="font-display text-2xl font-semibold">Color pickers</h3>
      <p class="max-w-prose text-sm text-fg-muted">
        Marker, glow and signal colors with hue, opacity and palette presets in one panel.
      </p>
      <div class="flex flex-wrap items-center gap-4">
        <NwColorPicker v-model="marker" label="Marker color" :presets="presets" />
        <NwColorPicker v-model="glow" label="Glow color" format="hsl" />
        <NwColorPicker label="Locked color" disabled :default-value="presets[1].value" />
      </div>
      <output class="block font-mono text-sm text-fg-muted" aria-label="Marker color value">{{
        marker
      }}</output>
    </div>

    <div class="grid min-w-0 gap-10 xl:grid-cols-2">
      <div class="grid min-w-0 gap-4">
        <h3 class="font-display text-2xl font-semibold">Color area</h3>
        <div class="grid gap-3">
          <span class="text-sm text-fg-muted">Saturation / brightness</span>
          <NwColorArea
            v-model="marker"
            color-space="hsb"
            x-channel="saturation"
            y-channel="brightness"
            aria-label="Marker saturation and brightness"
            ><NwColorAreaThumb
          /></NwColorArea>
        </div>
        <div class="grid gap-3">
          <span class="text-sm text-fg-muted">Disabled hue / saturation</span>
          <NwColorArea :model-value="marker" disabled aria-label="Locked color area" />
        </div>
      </div>

      <div class="grid min-w-0 gap-4">
        <h3 class="font-display text-2xl font-semibold">Color sliders</h3>
        <div v-for="channel in channels" :key="channel" class="grid gap-1">
          <span class="text-sm capitalize text-fg-muted">{{ channel }}</span>
          <NwColorSlider v-model="glow" :channel="channel" />
        </div>
        <div class="grid gap-1">
          <span class="text-sm text-fg-muted">Disabled hue</span>
          <NwColorSlider :model-value="marker" channel="hue" disabled />
        </div>
        <div class="flex items-start gap-6">
          <div class="grid justify-items-center gap-2">
            <span class="text-sm text-fg-muted">Vertical hue</span
            ><NwColorSlider v-model="marker" channel="hue" orientation="vertical" />
          </div>
          <div class="grid justify-items-center gap-2">
            <span class="text-sm text-fg-muted">Vertical opacity</span
            ><NwColorSlider v-model="glow" channel="alpha" orientation="vertical" />
          </div>
        </div>
      </div>

      <div class="grid min-w-0 gap-4">
        <h3 class="font-display text-2xl font-semibold">Color fields</h3>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Marker hex (small)<NwColorField v-model="marker" size="sm" label="Marker hex"
        /></label>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Glow hex (medium)<NwColorField v-model="glow" label="Glow hex"
        /></label>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Hue channel (large)<NwColorField
            v-model="marker"
            channel="hue"
            size="lg"
            label="Marker hue"
        /></label>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Opacity channel<NwColorField v-model="glow" channel="alpha" label="Glow opacity"
        /></label>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Invalid value<NwColorField
            :model-value="marker"
            invalid
            label="Invalid marker"
            aria-describedby="marker-error"
        /></label>
        <p id="marker-error" class="text-sm text-danger">
          This marker color fails the contrast gate for the selected surface. Choose another color.
        </p>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Disabled<NwColorField :model-value="marker" disabled label="Locked color value"
        /></label>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Read-only<NwColorField :model-value="marker" readonly label="Current color value"
        /></label>
      </div>

      <div class="grid min-w-0 gap-10">
        <div class="grid gap-4">
          <h3 class="font-display text-2xl font-semibold">Color swatches</h3>
          <div
            v-for="shape in ['rounded', 'square'] as const"
            :key="shape"
            class="flex flex-wrap items-center gap-4"
          >
            <span class="w-20 text-sm capitalize text-fg-muted">{{ shape }}</span>
            <NwColorSwatch
              v-for="size in ['sm', 'md', 'lg'] as const"
              :key="size"
              :color="marker"
              :shape="shape"
              :size="size"
              :label="`${size} ${shape} swatch`"
            />
          </div>
          <div class="flex items-center gap-4">
            <NwColorSwatch :color="glow" size="lg" label="Translucent glow" /><NwColorSwatch
              color="#00000000"
              size="lg"
              label="Transparent"
            /><span class="text-sm text-fg-muted">Alpha / transparent</span>
          </div>
        </div>
        <div class="grid gap-4">
          <h3 class="font-display text-2xl font-semibold">Signal presets</h3>
          <NwColorSwatchPicker v-model="signal" aria-label="Signal presets">
            <NwColorSwatchPickerItem
              v-for="preset in presets"
              :key="preset.value"
              :value="preset.value"
              :label="preset.label"
            />
          </NwColorSwatchPicker>
          <output class="block font-mono text-sm text-fg-muted" aria-label="Signal color value">{{
            signal
          }}</output>
          <span class="block text-sm text-fg-muted">Disabled presets</span>
          <NwColorSwatchPicker :model-value="signal" disabled aria-label="Locked signal presets">
            <NwColorSwatchPickerItem
              v-for="preset in presets"
              :key="preset.value"
              :value="preset.value"
              :label="preset.label"
              shape="square"
            />
          </NwColorSwatchPicker>
        </div>
      </div>
    </div>
  </section>
</template>
