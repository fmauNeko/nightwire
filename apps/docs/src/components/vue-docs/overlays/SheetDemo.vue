<script setup lang="ts">
import {
  NwButton,
  NwProvider,
  NwSheet,
  NwSheetBody,
  NwSheetClose,
  NwSheetContent,
  NwSheetDescription,
  NwSheetFooter,
  NwSheetHeader,
  NwSheetTitle,
  NwSheetTrigger,
} from '@nightwire/vue'

const sides = ['left', 'right'] as const
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-3">
      <NwSheet v-for="side in sides" :key="side">
        <NwSheetTrigger as-child>
          <NwButton variant="outline">Uplinks ({{ side }})</NwButton>
        </NwSheetTrigger>
        <NwSheetContent :side="side">
          <NwSheetHeader>
            <NwSheetTitle>Uplinks</NwSheetTitle>
            <NwSheetDescription>Four uplinks configured, one degraded.</NwSheetDescription>
          </NwSheetHeader>
          <NwSheetBody>
            <ul class="grid gap-2 text-sm text-fg-muted">
              <li>ams-01: 10 Gbit/s, healthy</li>
              <li>fra-02: 10 Gbit/s, draining</li>
              <li>hel-01: 1 Gbit/s, healthy</li>
              <li>waw-03: 1 Gbit/s, packet loss 2%</li>
            </ul>
          </NwSheetBody>
          <NwSheetFooter>
            <NwSheetClose as-child>
              <NwButton>Done</NwButton>
            </NwSheetClose>
          </NwSheetFooter>
        </NwSheetContent>
      </NwSheet>
    </div>
  </NwProvider>
</template>
