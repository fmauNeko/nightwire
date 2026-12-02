<script setup lang="ts">
import { accentNames } from '@nightwire/palette'
import { ref, watch } from 'vue'
import { NwFlavorSelect, NwLayout, NwLink, NwNavbar, NwProvider, NwSelect } from '../src/index.js'
import type { AccentName, FlavorName } from '../src/index.js'
import Actions from './showcase/Actions.vue'
import Navigation from './showcase/Navigation.vue'
import Feedback from './showcase/Feedback.vue'

const flavor = ref<FlavorName>('nocturne')
const accent = ref<AccentName>('indigo')
const accents = accentNames.map((value) => ({ value, label: value }))
watch([flavor, accent], ([nextFlavor, nextAccent]) => {
  document.documentElement.dataset['flavor'] = nextFlavor
  document.documentElement.dataset['accent'] = nextAccent
})
function chooseAccent(value: string | undefined) {
  const found = accentNames.find((name) => name === value)
  if (found) accent.value = found
}
</script>
<template>
  <NwProvider
    v-model:flavor="flavor"
    v-model:accent="accent"
    class="min-h-dvh bg-canvas text-fg wrap-anywhere"
  >
    <header>
      <NwNavbar label="Showcase sections">
        <template #brand
          ><a href="#main" class="inline-flex min-h-8 items-center font-display font-bold"
            >Nightwire</a
          ></template
        >
        <NwLink href="#actions">Actions and forms</NwLink>
        <NwLink href="#navigation">Navigation and content</NwLink>
        <NwLink href="#feedback">Overlays and data</NwLink>
      </NwNavbar>
    </header>
    <main id="main">
      <NwLayout layout="container" class="grid gap-12 py-8 sm:py-12">
        <div class="grid gap-5">
          <h1 class="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Vue components
          </h1>
          <p class="max-w-prose text-lg text-fg-muted">
            Try the controls and switch the preview theme without resetting the examples.
          </p>
          <div class="grid max-w-lg grid-cols-2 gap-3">
            <NwFlavorSelect v-model="flavor" />
            <div class="grid gap-1">
              <label id="accent-label" for="showcase-accent" class="text-sm font-semibold"
                >Accent</label
              >
              <NwSelect
                id="showcase-accent"
                :options="accents"
                :model-value="accent"
                @update:model-value="chooseAccent"
              />
            </div>
          </div>
        </div>
        <Actions />
        <Navigation />
        <Feedback />
      </NwLayout>
    </main>
  </NwProvider>
</template>
