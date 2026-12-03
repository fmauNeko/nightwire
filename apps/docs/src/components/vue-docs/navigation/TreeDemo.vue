<script setup lang="ts">
import { ref } from 'vue'
import { NwProvider, NwTree, NwTreeItem } from '@nightwire/vue'

interface Site {
  name: string
  children?: Site[]
}

const sites: Site[] = [
  { name: 'eu-west', children: [{ name: 'ams-01' }, { name: 'par-02' }] },
  { name: 'eu-north', children: [{ name: 'hel-01' }, { name: 'sto-01' }] },
  { name: 'Cold standby' },
]
const selected = ref<Site>()
const expanded = ref(['eu-west'])
</script>

<template>
  <NwProvider>
    <div class="grid w-full max-w-sm gap-3">
      <NwTree
        v-slot="{ flattenItems }"
        v-model="selected"
        v-model:expanded="expanded"
        :items="sites"
        :get-key="(site: Site) => site.name"
        aria-label="Sites"
        class="m-0 list-none p-0"
      >
        <NwTreeItem
          v-for="item in flattenItems"
          :key="item._id"
          v-bind="item.bind"
          :has-children="item.hasChildren"
        >
          {{ item.value.name }}
        </NwTreeItem>
      </NwTree>
      <output class="text-sm text-fg-muted">Selected: {{ selected?.name ?? 'none' }}</output>
    </div>
  </NwProvider>
</template>
