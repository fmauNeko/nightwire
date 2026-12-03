<script setup lang="ts">
import { Search } from '@lucide/vue'
import {
  NwField,
  NwFieldDescription,
  NwFieldError,
  NwFieldLabel,
  NwInput,
  NwInputGroup,
  NwInputGroupAddon,
  NwLabel,
  NwTextarea,
} from '../../../src/components/forms/index.js'

const sizes = ['xs', 'sm', 'md', 'lg'] as const
const types = [
  { type: 'email', label: 'Email', placeholder: 'ops@nightwire.dev' },
  { type: 'password', label: 'Password', placeholder: 'Access key' },
  { type: 'number', label: 'Number', placeholder: '443' },
  { type: 'tel', label: 'Telephone', placeholder: '555-0100' },
  { type: 'url', label: 'URL', placeholder: 'https://nightwire.dev' },
] as const
</script>
<template>
  <section id="forms-input" aria-labelledby="forms-input-title" class="grid gap-5">
    <h3 id="forms-input-title" class="font-display text-xl font-semibold">
      Label, input and field
    </h3>
    <div class="grid min-w-0 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="size in sizes" :key="size" class="grid gap-1.5">
        <NwLabel :for="`input-${size}`">{{ size }} input</NwLabel>
        <NwInput :id="`input-${size}`" :size="size" :placeholder="`${size} placeholder`" />
      </div>
      <NwField invalid>
        <NwFieldLabel>Invalid host</NwFieldLabel>
        <NwInput default-value="relay 01" />
        <NwFieldDescription>Letters, digits and dashes.</NwFieldDescription>
        <NwFieldError>Host names cannot contain spaces.</NwFieldError>
      </NwField>
      <NwField disabled>
        <NwFieldLabel>Disabled</NwFieldLabel>
        <NwInput default-value="locked" />
        <NwFieldDescription>Managed by the cluster.</NwFieldDescription>
      </NwField>
      <NwField>
        <NwFieldLabel>Read only</NwFieldLabel>
        <NwInput readonly default-value="NW-0042" />
      </NwField>
      <NwField>
        <NwFieldLabel>Search</NwFieldLabel>
        <NwInput type="search" placeholder="Search nodes"
          ><template #leading><Search aria-hidden="true" /></template
          ><template #trailing>/</template></NwInput
        >
      </NwField>
      <NwField v-for="entry in types" :key="entry.type">
        <NwFieldLabel>{{ entry.label }}</NwFieldLabel>
        <NwInput :type="entry.type" :placeholder="entry.placeholder" />
      </NwField>
      <NwField
        v-slot="{ control }"
        label="Endpoint"
        hint="Use the host name only."
        error="Enter a reachable endpoint."
        required
      >
        <NwInputGroup>
          <template #start>https://</template>
          <NwInput v-bind="control" placeholder="node.example" />
        </NwInputGroup>
      </NwField>
    </div>
  </section>
  <section id="forms-input-group" aria-labelledby="forms-input-group-title" class="grid gap-5">
    <h3 id="forms-input-group-title" class="font-display text-xl font-semibold">Input groups</h3>
    <div class="grid min-w-0 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="size in sizes" :key="size" class="grid gap-1.5">
        <NwLabel :for="`port-${size}`">Port {{ size }}</NwLabel>
        <NwInputGroup :size="size">
          <NwInputGroupAddon>tcp</NwInputGroupAddon>
          <NwInput :id="`port-${size}`" :size="size" default-value="8443" />
          <NwInputGroupAddon>/s</NwInputGroupAddon>
        </NwInputGroup>
      </div>
    </div>
  </section>
  <section id="forms-textarea" aria-labelledby="forms-textarea-title" class="grid gap-5">
    <h3 id="forms-textarea-title" class="font-display text-xl font-semibold">Textarea</h3>
    <div class="grid min-w-0 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <NwField v-for="size in ['sm', 'md', 'lg'] as const" :key="size">
        <NwFieldLabel>Notes {{ size }}</NwFieldLabel>
        <NwTextarea :size="size" placeholder="Leave a note for the next shift" />
      </NwField>
      <NwField invalid>
        <NwFieldLabel>Invalid</NwFieldLabel>
        <NwTextarea default-value="Too short" />
        <NwFieldError>Describe the change in more detail.</NwFieldError>
      </NwField>
      <NwField disabled>
        <NwFieldLabel>Disabled</NwFieldLabel>
        <NwTextarea default-value="Archived incident report" />
      </NwField>
      <NwField>
        <NwFieldLabel>Auto resize</NwFieldLabel>
        <NwTextarea auto-resize placeholder="Grows as you type" />
      </NwField>
    </div>
  </section>
</template>
