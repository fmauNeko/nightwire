<script setup lang="ts">
import { useNwFieldControl, type NwFieldControlAttrs } from './useNwFieldControl.js'

defineSlots<{ default(props: { control: NwFieldControlAttrs }): unknown }>()
const control = useNwFieldControl()
</script>
<template><slot :control="control" /></template>
