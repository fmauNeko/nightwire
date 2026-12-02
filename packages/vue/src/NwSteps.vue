<script setup lang="ts">
import { Check } from '@lucide/vue'
withDefaults(
  defineProps<{
    readonly label?: string
    readonly items: readonly string[]
    readonly current: number
  }>(),
  { label: 'Steps' },
)
</script>
<template>
  <ol :aria-label="label" class="flex flex-wrap gap-x-4 gap-y-2">
    <li
      v-for="(item, index) in items"
      :key="index"
      :aria-current="index === current ? 'step' : undefined"
      class="flex items-center gap-2 text-sm aria-[current=step]:font-semibold"
    >
      <span
        aria-hidden="true"
        :class="[
          'grid size-7 shrink-0 place-items-center rounded-full border border-line-strong tabular-nums',
          index === current && 'bg-primary text-on-primary',
        ]"
      >
        <Check v-if="index < current" class="size-4" />
        <template v-else>{{ index + 1 }}</template>
      </span>
      <span v-if="index < current" class="sr-only">Completed: </span>{{ item }}
    </li>
  </ol>
</template>
