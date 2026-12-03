<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  NwBreadcrumb,
  NwBreadcrumbEllipsis,
  NwBreadcrumbItem,
  NwBreadcrumbLink,
  NwBreadcrumbList,
  NwBreadcrumbPage,
  NwBreadcrumbSeparator,
  NwProvider,
} from '@nightwire/vue'

const path = ['Regions', 'eu-north', 'Relays', 'hel-01']
const depth = ref(path.length)
const trail = computed(() => path.slice(0, depth.value))
</script>

<template>
  <NwProvider>
    <div class="grid gap-3">
      <NwBreadcrumb>
        <NwBreadcrumbList>
          <NwBreadcrumbItem>
            <NwBreadcrumbLink href="#nwbreadcrumb">Console</NwBreadcrumbLink>
          </NwBreadcrumbItem>
          <NwBreadcrumbSeparator />
          <NwBreadcrumbItem>
            <NwBreadcrumbEllipsis />
          </NwBreadcrumbItem>
          <template v-for="(segment, index) in trail" :key="segment">
            <NwBreadcrumbSeparator />
            <NwBreadcrumbItem>
              <NwBreadcrumbPage v-if="index === trail.length - 1">{{ segment }}</NwBreadcrumbPage>
              <NwBreadcrumbLink v-else href="#nwbreadcrumb" @click.prevent="depth = index + 1">{{
                segment
              }}</NwBreadcrumbLink>
            </NwBreadcrumbItem>
          </template>
        </NwBreadcrumbList>
      </NwBreadcrumb>
      <button
        v-if="depth < path.length"
        type="button"
        class="justify-self-start text-sm text-link underline underline-offset-4"
        @click="depth = path.length"
      >
        Back to hel-01
      </button>
    </div>
  </NwProvider>
</template>
