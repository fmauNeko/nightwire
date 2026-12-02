<script setup lang="ts">
import { codeSlots } from '../../../theme/code.js'
defineProps<{ readonly block?: boolean }>()
</script>
<template>
  <pre
    v-if="block"
    :class="codeSlots.block"
    tabindex="0"
  ><code :class="codeSlots.blockCode"><slot /></code></pre>
  <code v-else :class="codeSlots.inline"><slot /></code>
</template>
