<script setup lang="ts">
import { kbdSlots } from '../../../theme/kbd.js'
</script>

<template>
  <kbd :class="kbdSlots.root"><slot /></kbd>
</template>
