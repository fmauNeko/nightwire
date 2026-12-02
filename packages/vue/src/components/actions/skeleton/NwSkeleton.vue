<script setup lang="ts">
import { skeleton } from '../../../theme/skeleton.js'
defineProps<{ readonly shape?: 'line' | 'circle' | 'block' }>()
</script>
<template><span aria-hidden="true" :class="skeleton({ shape })" /></template>
