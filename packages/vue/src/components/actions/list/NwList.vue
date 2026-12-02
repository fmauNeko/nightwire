<script setup lang="ts">
import { listSlots } from '../../../theme/list.js'
defineProps<{ readonly ordered?: boolean; readonly items?: readonly string[] }>()
</script>
<template>
  <component
    :is="ordered ? 'ol' : 'ul'"
    :class="[listSlots.root, ordered ? listSlots.ordered : listSlots.unordered]"
  >
    <slot
      ><li v-for="(item, index) in items" :key="index">{{ item }}</li></slot
    >
  </component>
</template>
