<script setup lang="ts">
import Floating from './overlays/Floating.vue'
import Menus from './overlays/Menus.vue'
import Modals from './overlays/Modals.vue'
import Notifications from './overlays/Notifications.vue'
</script>
<template>
  <section id="overlays" aria-labelledby="overlays-title" class="grid gap-8">
    <h2 id="overlays-title" class="font-display text-3xl font-semibold">Overlays</h2>
    <Modals />
    <Floating />
    <Menus />
    <Notifications />
  </section>
</template>
