<script setup lang="ts">
import { commandPaletteSlots } from '../../../theme/command-palette.js'
import { computed, useId, watch } from 'vue'
import { ListboxRoot, ListboxFilter, ListboxContent, ListboxItem } from 'reka-ui'
import { ref } from 'vue'
import NwDialog from '../dialog/NwDialog.vue'
import { entry, option } from '../../../theme/shared.js'
import type { NwOption } from '../../../types.js'

const props = withDefaults(
  defineProps<{
    readonly title?: string
    readonly description?: string
    readonly triggerLabel?: string
    readonly searchLabel?: string
    readonly emptyText?: string
    readonly commands: readonly (NwOption & { readonly keywords?: readonly string[] })[]
  }>(),
  {
    title: 'Command palette',
    description: 'Search for a command to run.',
    searchLabel: 'Search commands',
    emptyText: 'No matching commands',
  },
)
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ select: [value: string] }>()
const query = ref('')
const id = useId()
const matches = computed(() => {
  const words = query.value.toLocaleLowerCase().trim().split(/\s+/)
  return props.commands.filter((item) => {
    const text = [item.label, ...(item.keywords ?? [])].join(' ').toLocaleLowerCase()
    return words.every((word) => text.includes(word))
  })
})
watch(open, (value) => {
  if (!value) query.value = ''
})
function choose(value: string) {
  open.value = false
  emit('select', value)
}
</script>
<template>
  <NwDialog
    v-model:open="open"
    :title="title"
    :description="description"
    :trigger-label="triggerLabel"
  >
    <ListboxRoot :class="commandPaletteSlots.root" highlight-on-hover>
      <ListboxFilter
        v-model="query"
        role="combobox"
        :aria-label="searchLabel"
        :placeholder="searchLabel"
        :aria-controls="id"
        aria-expanded="true"
        aria-autocomplete="list"
        :class="[entry(), commandPaletteSlots.input]"
      />
      <ListboxContent :id="id" :aria-label="title" :class="commandPaletteSlots.results">
        <ListboxItem
          v-for="item in matches"
          :key="item.value"
          :value="item.value"
          :disabled="item.disabled"
          :class="option"
          @select="choose(item.value)"
        >
          {{ item.label }}
        </ListboxItem>
      </ListboxContent>
      <p v-if="!matches.length" role="status" :class="commandPaletteSlots.empty">{{ emptyText }}</p>
    </ListboxRoot>
  </NwDialog>
</template>
