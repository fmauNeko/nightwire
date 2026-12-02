<template>
  <div
    class="flex min-w-0 items-center gap-2 rounded-md border border-line-strong bg-canvas text-fg [&_input]:border-transparent"
  >
    <span v-if="$slots.start" class="ps-3 text-fg-muted"><slot name="start" /></span>
    <div class="min-w-0 flex-1"><slot /></div>
    <span v-if="$slots.end" class="pe-3 text-fg-muted"><slot name="end" /></span>
  </div>
</template>
