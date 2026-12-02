<script setup lang="ts">
import { tableSlots } from '../../../theme/table.js'
import { focus } from '../../../theme/shared.js'
defineProps<{ readonly caption: string; readonly striped?: boolean }>()
</script>
<template>
  <div tabindex="0" role="region" :aria-label="caption" :class="[tableSlots.viewport, focus]">
    <table :class="[tableSlots.table, striped && tableSlots.striped]">
      <caption>
        {{
          caption
        }}
      </caption>
      <slot />
    </table>
  </div>
</template>
