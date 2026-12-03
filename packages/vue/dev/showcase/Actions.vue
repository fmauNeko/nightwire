<script setup lang="ts">
import Buttons from './actions/Buttons.vue'
import Data from './actions/Data.vue'
import Indicators from './actions/Indicators.vue'
import Surfaces from './actions/Surfaces.vue'
</script>
<template>
  <section id="actions" aria-labelledby="actions-title" class="grid gap-8">
    <h2 id="actions-title" class="font-display text-3xl font-semibold">Actions</h2>
    <Buttons />
    <Surfaces />
    <Indicators />
    <Data />
  </section>
</template>
