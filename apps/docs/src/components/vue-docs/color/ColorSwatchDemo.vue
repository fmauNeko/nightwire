<script setup lang="ts">
import { NwColorSwatch, NwProvider } from '@nightwire/vue'

const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-4">
      <NwColorSwatch
        v-for="size in sizes"
        :key="size"
        color="#f8e445"
        :size="size"
        :label="`Volt yellow, ${size}`"
      />
      <NwColorSwatch color="#f8e445" size="lg" shape="square" label="Volt yellow, square" />
      <NwColorSwatch color="#5eddfe80" size="lg" label="Ice at half opacity" />
    </div>
  </NwProvider>
</template>
