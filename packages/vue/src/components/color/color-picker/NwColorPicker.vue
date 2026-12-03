<script setup lang="ts">
import { computed, ref, type HTMLAttributes } from 'vue'
import { X } from '@lucide/vue'
import { accentNames, flavors, type FlavorName } from '@nightwire/palette'
import {
  PopoverRoot,
  PopoverTrigger,
  PopoverPortal,
  PopoverContent,
  PopoverClose,
  colorToString,
  normalizeColor,
  type Color,
  type ColorFormat,
} from 'reka-ui'
import { useNightwireTheme, useThemeAttrs } from '../../../foundations/context.js'
import { colorPicker } from '../../../theme/color-picker.js'
import { cn } from '../../../utils/index.js'
import NwColorArea from '../color-area/NwColorArea.vue'
import NwColorSlider from '../color-slider/NwColorSlider.vue'
import NwColorField from '../color-field/NwColorField.vue'
import NwColorSwatch from '../color-swatch/NwColorSwatch.vue'
import NwColorSwatchPicker from '../color-swatch-picker/NwColorSwatchPicker.vue'
import NwColorSwatchPickerItem from '../color-swatch-picker/NwColorSwatchPickerItem.vue'

defineOptions({ inheritAttrs: false })
export interface NwColorPreset {
  readonly value: string
  readonly label?: string
}
export interface NwColorPickerProps {
  readonly modelValue?: string | Color
  readonly defaultValue?: string | Color
  readonly format?: ColorFormat
  readonly label?: string
  readonly disabled?: boolean
  readonly presets?: readonly NwColorPreset[]
  readonly class?: HTMLAttributes['class']
  readonly open?: boolean
  readonly defaultOpen?: boolean
  readonly closeLabel?: string
}

/** Default presets: the accent colors of the active flavor, straight from @nightwire/palette. */
function flavorPresets(flavor: FlavorName | undefined): readonly NwColorPreset[] {
  const active = flavors[flavor ?? 'nocturne']
  return accentNames.map((name) => {
    const color = active.colors[name]
    return { value: color.hex, label: color.label }
  })
}

const props = withDefaults(defineProps<NwColorPickerProps>(), {
  label: 'Choose color',
  format: 'hex',
  closeLabel: 'Close color picker',
  open: undefined,
})
const emits = defineEmits<{
  'update:modelValue': [value: string]
  'update:open': [value: boolean]
}>()
const theme = useThemeAttrs()
const scope = useNightwireTheme()
const presets = computed(() => props.presets ?? flavorPresets(scope.value.flavor))
const internalColor = ref<string | Color>(
  props.defaultValue ?? { space: 'hsl', h: 0, s: 100, l: 50, alpha: 1 },
)
const model = computed(() => props.modelValue ?? internalColor.value)
const internalOpen = ref(props.defaultOpen ?? false)
const open = computed({
  get: () => props.open ?? internalOpen.value,
  set: (value: boolean) => {
    internalOpen.value = value
    emits('update:open', value)
  },
})
const value = computed(() => colorToString(normalizeColor(model.value), 'hex'))
function updateColor(color: string | Color): void {
  const formatted = colorToString(normalizeColor(color), props.format)
  internalColor.value = formatted
  emits('update:modelValue', formatted)
}
function selectPreset(color: unknown): void {
  // Reka's Listbox emits AcceptableValue; this single-selection picker supplies strings.
  if (typeof color === 'string') updateColor(color)
}
const ui = colorPicker()
</script>

<template>
  <PopoverRoot v-model:open="open">
    <PopoverTrigger
      v-bind="$attrs"
      :disabled="disabled"
      :aria-label="label"
      :class="ui.trigger({ class: cn(props.class) })"
    >
      <NwColorSwatch :color="value" size="sm" />
      <slot :value="value">{{ label }}</slot>
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        v-bind="theme"
        :aria-label="label"
        :side-offset="8"
        align="start"
        :collision-padding="16"
        :class="ui.content()"
      >
        <div :class="ui.header()">
          <span :class="ui.title()">{{ label }}</span>
          <PopoverClose :aria-label="closeLabel" :class="ui.close()"
            ><X class="size-4" aria-hidden="true"
          /></PopoverClose>
        </div>
        <NwColorArea
          :model-value="value"
          color-space="hsb"
          x-channel="saturation"
          y-channel="brightness"
          :disabled="disabled"
          @update:model-value="updateColor"
        />
        <div :class="ui.label()">
          <span>Hue</span
          ><NwColorSlider
            :model-value="value"
            channel="hue"
            :disabled="disabled"
            @update:model-value="updateColor"
          />
        </div>
        <div :class="ui.label()">
          <span>Opacity</span
          ><NwColorSlider
            :model-value="value"
            channel="alpha"
            :disabled="disabled"
            @update:model-value="updateColor"
          />
        </div>
        <label :class="ui.label()"
          ><span>Color value</span
          ><NwColorField
            :model-value="value"
            :disabled="disabled"
            @update:model-value="updateColor"
        /></label>
        <NwColorSwatchPicker
          v-if="presets.length"
          :model-value="value"
          aria-label="Color presets"
          :disabled="disabled"
          @update:model-value="selectPreset"
        >
          <NwColorSwatchPickerItem
            v-for="preset in presets"
            :key="preset.value"
            :value="preset.value"
            :label="preset.label"
          />
        </NwColorSwatchPicker>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
