<script setup lang="ts">
import AutocompleteDemo from './selection/AutocompleteDemo.vue'
import ComboboxDemo from './selection/ComboboxDemo.vue'
import ListboxDemo from './selection/ListboxDemo.vue'
import SelectDemo from './selection/SelectDemo.vue'
</script>
<template>
  <section id="selection" aria-labelledby="selection-title" class="grid min-w-0 gap-10">
    <h2 id="selection-title" class="font-display text-3xl font-semibold">Selection</h2>
    <SelectDemo />
    <ComboboxDemo />
    <AutocompleteDemo />
    <ListboxDemo />
  </section>
</template>
