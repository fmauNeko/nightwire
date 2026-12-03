<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  NwField,
  NwInput,
  NwProvider,
  NwSelect,
  NwSelectContent,
  NwSelectItem,
  NwSelectTrigger,
  NwSelectValue,
} from '@nightwire/vue'

const registered = ['relay-01']
const host = ref<string | number>('relay-01')
const region = ref('arc')
const hostError = computed(() =>
  registered.includes(String(host.value)) ? 'relay-01 is already registered.' : undefined,
)
</script>

<template>
  <NwProvider>
    <div class="grid w-full max-w-md gap-5">
      <NwField name="host" label="Host name" hint="Unique within the cluster." :error="hostError">
        <NwInput v-model="host" autocomplete="off" />
      </NwField>
      <NwField v-slot="{ control }" name="region" label="Region" hint="Where the relay runs.">
        <NwSelect v-model="region">
          <NwSelectTrigger v-bind="control"><NwSelectValue /></NwSelectTrigger>
          <NwSelectContent>
            <NwSelectItem value="arc">Arc</NwSelectItem>
            <NwSelectItem value="circuit">Circuit</NwSelectItem>
            <NwSelectItem value="ice">Ice</NwSelectItem>
          </NwSelectContent>
        </NwSelect>
      </NwField>
    </div>
  </NwProvider>
</template>
