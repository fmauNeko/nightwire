<script setup lang="ts">
import { Label } from 'reka-ui'
import { computed, useId } from 'vue'

const props = defineProps<{
  readonly id?: string
  readonly label: string
  readonly hint?: string
  readonly error?: string
  readonly required?: boolean
}>()
const fallbackId = useId()
const id = computed(() => props.id ?? fallbackId)
const control = computed(() => ({
  id: id.value,
  'aria-describedby':
    [props.hint && `${id.value}-hint`, props.error && `${id.value}-error`]
      .filter(Boolean)
      .join(' ') || undefined,
  'aria-invalid': props.error ? true : undefined,
  required: props.required,
}))
</script>
<template>
  <div class="grid min-w-0 gap-1">
    <Label :for="id" class="text-sm font-semibold"
      >{{ label }}<span v-if="required" aria-hidden="true"> *</span></Label
    >
    <slot :control="control" />
    <p v-if="hint" :id="`${id}-hint`" class="text-sm text-fg-muted">{{ hint }}</p>
    <p
      v-if="error"
      :id="`${id}-error`"
      class="text-sm text-[color:color-mix(in_oklab,var(--nw-danger)_var(--nw-soft-ink),var(--nw-fg))]"
    >
      {{ error }}
    </p>
  </div>
</template>
