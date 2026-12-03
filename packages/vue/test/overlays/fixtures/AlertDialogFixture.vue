<script setup lang="ts">
import { ref } from 'vue'
import {
  NwAlertDialog,
  NwAlertDialogAction,
  NwAlertDialogCancel,
  NwAlertDialogContent,
  NwAlertDialogDescription,
  NwAlertDialogFooter,
  NwAlertDialogHeader,
  NwAlertDialogTitle,
  NwAlertDialogTrigger,
} from '../../../src/components/overlays/index.js'

const result = ref('kept')
</script>

<template>
  <NwAlertDialog>
    <NwAlertDialogTrigger>Revoke key</NwAlertDialogTrigger>
    <NwAlertDialogContent intent="danger">
      <NwAlertDialogHeader>
        <NwAlertDialogTitle>Revoke access key?</NwAlertDialogTitle>
        <NwAlertDialogDescription
          >Every client that uses this key loses access at once.</NwAlertDialogDescription
        >
      </NwAlertDialogHeader>
      <NwAlertDialogFooter>
        <NwAlertDialogCancel>Keep key</NwAlertDialogCancel>
        <NwAlertDialogAction intent="danger" @click="result = 'revoked'"
          >Revoke</NwAlertDialogAction
        >
      </NwAlertDialogFooter>
    </NwAlertDialogContent>
  </NwAlertDialog>
  <output aria-label="Key state">{{ result }}</output>
</template>
