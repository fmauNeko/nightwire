<script setup lang="ts">
import { ref } from 'vue'
import {
  NwAvatar,
  NwBreadcrumbs,
  NwCode,
  NwDivider,
  NwDropdownMenu,
  NwKbd,
  NwLayout,
  NwLink,
  NwList,
  NwPagination,
  NwSidenav,
  NwTabs,
} from '../../src/index.js'

const selection = ref('')
const page = ref(1)
const pages = [
  { value: 'overview', label: 'Overview' },
  { value: 'details', label: 'Details' },
  { value: 'history', label: 'History', disabled: true },
]
</script>
<template>
  <section id="navigation" aria-labelledby="navigation-title" class="grid gap-6">
    <h2 id="navigation-title" class="font-display text-3xl font-semibold">
      Navigation and content
    </h2>
    <NwBreadcrumbs :items="[{ href: '#main', label: 'Library' }, { label: 'Navigation' }]" />
    <NwLayout layout="grid">
      <NwSidenav
        label="Example routes"
        :items="[
          { href: '#actions', label: 'Controls' },
          { href: '#navigation', label: 'Wayfinding', current: true },
          { href: '#feedback', label: 'Feedback' },
        ]"
      />
      <NwTabs label="Endpoint views" :tabs="pages">
        <template #overview>Choose a tab to inspect this endpoint.</template>
        <template #details>Traffic is encrypted in transit.</template>
      </NwTabs>
    </NwLayout>
    <NwPagination v-model="page" :total="100" />
    <NwLayout layout="cluster">
      <NwDropdownMenu
        label="Endpoint actions"
        :items="[
          { value: 'copy', label: 'Copy address' },
          { value: 'export', label: 'Export settings' },
          { value: 'delete', label: 'Delete endpoint', disabled: true },
        ]"
        @select="selection = $event"
      />
      <span v-if="selection" role="status" class="text-sm">Selected: {{ selection }}</span>
    </NwLayout>
    <NwDivider />
    <NwLayout layout="cluster">
      <NwAvatar name="Ari Chen" fallback="AC" />
      <span>Press <NwKbd>F8</NwKbd> to focus notifications.</span>
      <NwLink href="#feedback">Try notifications</NwLink>
    </NwLayout>
    <NwList :items="['Read the endpoint status.', 'Check the logs for details.']" ordered />
    <NwCode block>pnpm --filter @nightwire/vue dev</NwCode>
  </section>
</template>
