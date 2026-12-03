<script setup lang="ts">
import Wayfinding from './navigation/Wayfinding.vue'
import Disclosure from './navigation/Disclosure.vue'
import Layout from './navigation/Layout.vue'
</script>

<template>
  <section id="navigation" aria-labelledby="navigation-title" class="grid min-w-0 gap-12">
    <h2 id="navigation-title" class="font-display text-3xl font-semibold">Navigation</h2>
    <Wayfinding />
    <Disclosure />
    <Layout />
  </section>
</template>
