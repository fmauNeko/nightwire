<script setup lang="ts">
import { ref } from 'vue'
import {
  NwProvider,
  NwSidenav,
  NwSidenavGroup,
  NwSidenavItem,
  NwSidenavLink,
  NwSidenavList,
} from '@nightwire/vue'

const groups = [
  { label: 'Traffic', links: ['Routes', 'Rate limits', 'Peering'] },
  { label: 'Security', links: ['Keys', 'Audit log'] },
]
const current = ref('Routes')
</script>

<template>
  <NwProvider class="w-full max-w-xs">
    <NwSidenav label="Console sections">
      <NwSidenavGroup v-for="group in groups" :key="group.label" :label="group.label">
        <NwSidenavList>
          <NwSidenavItem v-for="link in group.links" :key="link">
            <NwSidenavLink
              href="#nwsidenav"
              :current="link === current"
              @click.prevent="current = link"
              >{{ link }}</NwSidenavLink
            >
          </NwSidenavItem>
        </NwSidenavList>
      </NwSidenavGroup>
    </NwSidenav>
  </NwProvider>
</template>
