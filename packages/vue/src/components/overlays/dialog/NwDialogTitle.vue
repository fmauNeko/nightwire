<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DialogTitle, useForwardProps, type DialogTitleProps } from 'reka-ui'
import { dialog } from '../../../theme/dialog.js'
import { cn } from '../../../utils/index.js'

export interface NwDialogTitleProps extends DialogTitleProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwDialogTitleProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <DialogTitle v-bind="forwarded" :class="cn(dialog().title(), props.class)">
    <slot />
  </DialogTitle>
</template>
