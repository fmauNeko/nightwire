<script setup lang="ts">
import {
  NwSheet,
  NwSheetBody,
  NwSheetClose,
  NwSheetContent,
  NwSheetDescription,
  NwSheetFooter,
  NwSheetHeader,
  NwSheetTitle,
  NwSheetTrigger,
  type NwSheetContentProps,
} from '../../../src/components/overlays/index.js'

defineProps<{ side?: NwSheetContentProps['side']; closeLabel?: string }>()
</script>

<template>
  <NwSheet>
    <NwSheetTrigger>Open filters</NwSheetTrigger>
    <NwSheetContent :side="side" :close-label="closeLabel">
      <NwSheetHeader>
        <NwSheetTitle>Filters</NwSheetTitle>
        <NwSheetDescription>Region, status and owner.</NwSheetDescription>
      </NwSheetHeader>
      <NwSheetBody><p>No filters applied.</p></NwSheetBody>
      <NwSheetFooter>
        <NwSheetClose>Apply</NwSheetClose>
      </NwSheetFooter>
    </NwSheetContent>
  </NwSheet>
</template>
