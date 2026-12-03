<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DialogDescription, useForwardProps, type DialogDescriptionProps } from 'reka-ui'
import { dialog } from '../../../theme/dialog.js'
import { cn } from '../../../utils/index.js'

export interface NwDialogDescriptionProps extends DialogDescriptionProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwDialogDescriptionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <DialogDescription v-bind="forwarded" :class="cn(dialog().description(), props.class)">
    <slot />
  </DialogDescription>
</template>
