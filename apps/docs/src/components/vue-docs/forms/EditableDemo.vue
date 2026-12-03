<script setup lang="ts">
import {
  NwEditable,
  NwEditableArea,
  NwEditableCancelTrigger,
  NwEditableEditTrigger,
  NwEditableInput,
  NwEditablePreview,
  NwEditableSubmitTrigger,
  NwProvider,
} from '@nightwire/vue'
</script>

<template>
  <NwProvider>
    <NwEditable
      default-value="North relay"
      activation-mode="none"
      submit-mode="enter"
      role="group"
      aria-label="Relay name editor"
      class="w-full max-w-sm"
    >
      <NwEditableArea class="basis-full">
        <NwEditablePreview class="[&[hidden]]:hidden" />
        <NwEditableInput label="Relay name" class="[&[hidden]]:hidden" />
      </NwEditableArea>
      <NwEditableEditTrigger class="[&[hidden]]:hidden" />
      <NwEditableSubmitTrigger class="[&[hidden]]:hidden" />
      <NwEditableCancelTrigger class="[&[hidden]]:hidden" />
    </NwEditable>
  </NwProvider>
</template>
