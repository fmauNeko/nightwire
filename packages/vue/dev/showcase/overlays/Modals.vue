<script setup lang="ts">
import { ref } from 'vue'
import {
  NwAlertDialog,
  NwAlertDialogAction,
  NwAlertDialogCancel,
  NwAlertDialogContent,
  NwAlertDialogDescription,
  NwAlertDialogFooter,
  NwAlertDialogHeader,
  NwAlertDialogTitle,
  NwAlertDialogTrigger,
  NwButton,
  NwDialog,
  NwDialogBody,
  NwDialogClose,
  NwDialogContent,
  NwDialogDescription,
  NwDialogFooter,
  NwDialogHeader,
  NwDialogTitle,
  NwDialogTrigger,
  NwDrawer,
  NwDrawerBody,
  NwDrawerClose,
  NwDrawerContent,
  NwDrawerDescription,
  NwDrawerFooter,
  NwDrawerHeader,
  NwDrawerTitle,
  NwDrawerTrigger,
  NwSheet,
  NwSheetBody,
  NwSheetClose,
  NwSheetContent,
  NwSheetDescription,
  NwSheetFooter,
  NwSheetHeader,
  NwSheetTitle,
  NwSheetTrigger,
  type NwDialogContentProps,
  type NwDrawerProps,
  type NwSheetContentProps,
} from '../../../src/index.js'

const sizes: NonNullable<NwDialogContentProps['size']>[] = ['sm', 'md', 'lg', 'xl', 'full']
const sides: NonNullable<NwSheetContentProps['side']>[] = ['right', 'left', 'top', 'bottom']
const directions: NonNullable<NwDrawerProps['swipeDirection']>[] = ['down', 'up', 'left', 'right']
const keyState = ref('active')
</script>
<template>
  <div class="grid gap-4">
    <h3 class="font-display text-xl font-semibold">Dialogs and panels</h3>
    <div class="flex flex-wrap gap-3">
      <NwDialog v-for="size in sizes" :key="size">
        <NwDialogTrigger as-child>
          <NwButton variant="outline" intent="neutral">Dialog {{ size }}</NwButton>
        </NwDialogTrigger>
        <NwDialogContent :size="size">
          <NwDialogHeader>
            <NwDialogTitle>Endpoint details</NwDialogTitle>
            <NwDialogDescription>Inspect the selected endpoint.</NwDialogDescription>
          </NwDialogHeader>
          <NwDialogBody>
            <p>Zone: Arc. Latency: 12 ms. Size preset: {{ size }}.</p>
          </NwDialogBody>
          <NwDialogFooter>
            <NwDialogClose as-child>
              <NwButton variant="ghost" intent="neutral">Cancel</NwButton>
            </NwDialogClose>
            <NwDialogClose as-child><NwButton>Save</NwButton></NwDialogClose>
          </NwDialogFooter>
        </NwDialogContent>
      </NwDialog>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <NwAlertDialog>
        <NwAlertDialogTrigger as-child>
          <NwButton intent="danger" variant="soft">Revoke key</NwButton>
        </NwAlertDialogTrigger>
        <NwAlertDialogContent intent="danger">
          <NwAlertDialogHeader>
            <NwAlertDialogTitle>Revoke access key?</NwAlertDialogTitle>
            <NwAlertDialogDescription>
              Every client that uses this key loses access at once.
            </NwAlertDialogDescription>
          </NwAlertDialogHeader>
          <NwAlertDialogFooter>
            <NwAlertDialogCancel>Keep key</NwAlertDialogCancel>
            <NwAlertDialogAction intent="danger" @click="keyState = 'revoked'">
              Revoke
            </NwAlertDialogAction>
          </NwAlertDialogFooter>
        </NwAlertDialogContent>
      </NwAlertDialog>
      <span class="text-sm text-fg-muted">Key: {{ keyState }}</span>
    </div>
    <div class="flex flex-wrap gap-3">
      <NwSheet v-for="side in sides" :key="side">
        <NwSheetTrigger as-child>
          <NwButton variant="outline" intent="neutral">Sheet {{ side }}</NwButton>
        </NwSheetTrigger>
        <NwSheetContent :side="side">
          <NwSheetHeader>
            <NwSheetTitle>Filters</NwSheetTitle>
            <NwSheetDescription>Region, status and owner.</NwSheetDescription>
          </NwSheetHeader>
          <NwSheetBody><p>No filters applied.</p></NwSheetBody>
          <NwSheetFooter>
            <NwSheetClose as-child><NwButton>Apply</NwButton></NwSheetClose>
          </NwSheetFooter>
        </NwSheetContent>
      </NwSheet>
    </div>
    <div class="flex flex-wrap gap-3">
      <NwDrawer v-for="direction in directions" :key="direction" :swipe-direction="direction">
        <NwDrawerTrigger as-child>
          <NwButton variant="outline" intent="neutral">Drawer {{ direction }}</NwButton>
        </NwDrawerTrigger>
        <NwDrawerContent show-close>
          <NwDrawerHeader>
            <NwDrawerTitle>Connection logs</NwDrawerTitle>
            <NwDrawerDescription
              >Swipe {{ direction }} or press Escape to close.</NwDrawerDescription
            >
          </NwDrawerHeader>
          <NwDrawerBody><p>Handshake completed. No new events.</p></NwDrawerBody>
          <NwDrawerFooter>
            <NwDrawerClose as-child><NwButton>Done</NwButton></NwDrawerClose>
          </NwDrawerFooter>
        </NwDrawerContent>
      </NwDrawer>
    </div>
  </div>
</template>
