<script lang="ts">
import type { FieldErrorProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwFieldErrorProps extends FieldErrorProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { FieldError, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { field } from '../../../theme/field.js'

const props = defineProps<NwFieldErrorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <FieldError
    v-bind="forwarded"
    v-slot="scope"
    :class="field().error({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
      ><ul v-if="scope.errors.length > 1">
        <li v-for="message in scope.errors" :key="message">{{ message }}</li>
      </ul>
      <template v-else>{{ scope.errors[0] }}</template></slot
    ></FieldError
  >
</template>
