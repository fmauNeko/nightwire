<script setup lang="ts">
import { ref } from 'vue'
import { NwTree, NwTreeItem } from '../../../src/components/navigation/index.js'
interface Node {
  readonly name: string
  readonly children?: Node[]
}
const items: Node[] = [{ name: 'Regions', children: [{ name: 'Edge' }] }, { name: 'Archive' }]
const selected = ref<Node>()
const expanded = ref<string[]>([])
</script>
<template>
  <NwTree
    v-slot="{ flattenItems }"
    v-model="selected"
    v-model:expanded="expanded"
    :items="items"
    :get-key="(item: Node) => item.name"
    aria-label="Endpoints"
  >
    <NwTreeItem
      v-for="item in flattenItems"
      :key="item._id"
      v-bind="item.bind"
      :has-children="item.hasChildren"
      >{{ item.value.name }}</NwTreeItem
    >
  </NwTree>
  <output>{{ selected?.name }}</output>
</template>
