<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { ListboxContent, ListboxFilter, ListboxItem, ListboxRoot } from 'reka-ui'
import { buttonStyle } from '../../../theme/button.js'
import { commandPalette } from '../../../theme/command-palette.js'
import { menu } from '../../../theme/menu.js'
import { entry } from '../../../theme/shared.js'
import type { NwOption } from '../../../types.js'
import NwDialog from '../dialog/NwDialog.vue'
import NwDialogBody from '../dialog/NwDialogBody.vue'
import NwDialogContent from '../dialog/NwDialogContent.vue'
import NwDialogDescription from '../dialog/NwDialogDescription.vue'
import NwDialogHeader from '../dialog/NwDialogHeader.vue'
import NwDialogTitle from '../dialog/NwDialogTitle.vue'
import NwDialogTrigger from '../dialog/NwDialogTrigger.vue'

export interface NwCommand extends NwOption {
  /** Extra words that match the command in the search field. */
  readonly keywords?: readonly string[]
}

export interface NwCommandPaletteProps {
  readonly commands: readonly NwCommand[]
  /** @default 'Command palette' */
  readonly title?: string
  /** @default 'Search for a command to run.' */
  readonly description?: string
  /** Renders an outline trigger button with this label (or use the `trigger` slot). */
  readonly triggerLabel?: string
  /** @default 'Search commands' */
  readonly searchLabel?: string
  /** @default 'No matching commands' */
  readonly emptyText?: string
}

const props = withDefaults(defineProps<NwCommandPaletteProps>(), {
  title: 'Command palette',
  description: 'Search for a command to run.',
  searchLabel: 'Search commands',
  emptyText: 'No matching commands',
})
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ select: [value: string] }>()
const query = ref('')
const resultsId = useId()
const ui = commandPalette()
const item = menu().item()
const matches = computed(() => {
  const words = query.value.toLocaleLowerCase().trim().split(/\s+/)
  return props.commands.filter((command) => {
    const text = [command.label, ...(command.keywords ?? [])].join(' ').toLocaleLowerCase()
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
  <NwDialog v-model:open="open">
    <NwDialogTrigger
      v-if="$slots.trigger || triggerLabel"
      :class="buttonStyle({ variant: 'outline', intent: 'neutral' })"
    >
      <slot name="trigger">{{ triggerLabel }}</slot>
    </NwDialogTrigger>
    <NwDialogContent>
      <NwDialogHeader>
        <NwDialogTitle>{{ title }}</NwDialogTitle>
        <NwDialogDescription>{{ description }}</NwDialogDescription>
      </NwDialogHeader>
      <NwDialogBody>
        <ListboxRoot :class="ui.root()" highlight-on-hover>
          <ListboxFilter
            v-model="query"
            role="combobox"
            :aria-label="searchLabel"
            :placeholder="searchLabel"
            :aria-controls="resultsId"
            aria-expanded="true"
            aria-autocomplete="list"
            :class="[entry(), ui.input()]"
          />
          <ListboxContent :id="resultsId" :aria-label="title" :class="ui.results()">
            <ListboxItem
              v-for="command in matches"
              :key="command.value"
              :value="command.value"
              :disabled="command.disabled"
              :class="item"
              @select="choose(command.value)"
            >
              {{ command.label }}
            </ListboxItem>
          </ListboxContent>
          <p v-if="!matches.length" role="status" :class="ui.empty()">{{ emptyText }}</p>
        </ListboxRoot>
      </NwDialogBody>
    </NwDialogContent>
  </NwDialog>
</template>
