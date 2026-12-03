<script setup lang="ts">
import { ref } from 'vue'
import {
  NwButton,
  NwField,
  NwFieldDescription,
  NwFieldError,
  NwFieldLabel,
  NwForm,
  NwInput,
  NwProvider,
} from '@nightwire/vue'

const saved = ref('')
function onSubmit(values: Record<string, unknown>) {
  saved.value = `Node ${String(values['node'])} registered.`
}
</script>

<template>
  <NwProvider>
    <NwForm class="w-full max-w-sm" @form-submit="onSubmit">
      <NwField name="node" required>
        <NwFieldLabel>Node name</NwFieldLabel>
        <NwInput autocomplete="off" placeholder="hel-01" />
        <NwFieldDescription>Shown on the cluster map.</NwFieldDescription>
        <NwFieldError />
      </NwField>
      <NwButton type="submit" intent="primary" variant="solid" class="justify-self-start">
        Register node
      </NwButton>
      <p v-if="saved" role="status" class="m-0 text-sm text-success">{{ saved }}</p>
    </NwForm>
  </NwProvider>
</template>
