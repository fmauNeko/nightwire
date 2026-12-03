<script setup lang="ts">
import { ref } from 'vue'
import {
  NwButton,
  NwNavbar,
  NwNavbarActions,
  NwNavbarBrand,
  NwNavbarLink,
  NwProvider,
} from '@nightwire/vue'

const sections = ['Relays', 'Routes', 'Audit log']
const current = ref('Relays')
</script>

<template>
  <NwProvider class="w-full">
    <NwNavbar label="Console">
      <template #brand>
        <NwNavbarBrand href="#nwnavbar">Relay console</NwNavbarBrand>
      </template>
      <NwNavbarLink
        v-for="section in sections"
        :key="section"
        href="#nwnavbar"
        :current="section === current"
        @click.prevent="current = section"
        >{{ section }}</NwNavbarLink
      >
      <template #actions>
        <NwNavbarActions>
          <NwButton size="sm" variant="outline">Sign out</NwButton>
        </NwNavbarActions>
      </template>
    </NwNavbar>
  </NwProvider>
</template>
