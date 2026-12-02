<script setup lang="ts">
import { fieldSlots } from '../../../theme/field.js'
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
  <div :class="fieldSlots.root">
    <Label :for="id" :class="fieldSlots.label"
      >{{ label }}<span v-if="required" aria-hidden="true"> *</span></Label
    >
    <slot :control="control" />
    <p v-if="hint" :id="`${id}-hint`" :class="fieldSlots.hint">{{ hint }}</p>
    <p v-if="error" :id="`${id}-error`" :class="fieldSlots.error">
      {{ error }}
    </p>
  </div>
</template>
