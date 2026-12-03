<script setup lang="ts">
import { themeScopeAttrs } from '../theme/provider.js'
import { ConfigProvider, ToastProvider, TooltipProvider } from 'reka-ui'
import { computed, provide, useId } from 'vue'
import type { AccentName, FlavorName } from '@nightwire/palette'
import { themeKey, useNightwireTheme } from './context.js'
import { provideToasts } from '../components/overlays/toast/useToast.js'

export interface NwProviderProps {
  readonly dir?: 'ltr' | 'rtl'
  readonly locale?: string
  readonly toastDuration?: number
  readonly tooltipDelay?: number
}

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<NwProviderProps>(), {
  dir: 'ltr',
  locale: 'en',
  toastDuration: 5000,
  tooltipDelay: 300,
})
const flavor = defineModel<FlavorName>('flavor')
const accent = defineModel<AccentName>('accent')
const parent = useNightwireTheme()
const scope = computed(() => ({
  flavor: flavor.value ?? parent.value.flavor,
  accent: accent.value ?? parent.value.accent,
  provided: true,
}))
provide(themeKey, scope)
provideToasts()
</script>

<template>
  <ConfigProvider :dir="props.dir" :locale="props.locale" :use-id="useId">
    <TooltipProvider :delay-duration="tooltipDelay">
      <ToastProvider :duration="toastDuration">
        <div v-bind="{ ...$attrs, ...themeScopeAttrs(scope) }" :dir="dir" :lang="locale">
          <slot />
        </div>
      </ToastProvider>
    </TooltipProvider>
  </ConfigProvider>
</template>
