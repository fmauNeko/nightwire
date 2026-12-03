import { ref } from 'vue'

export const zones = [
  { value: 'arc', label: 'Arc' },
  { value: 'circuit', label: 'Circuit' },
  { value: 'ice', label: 'Ice', disabled: true },
]
export const zone = ref('arc')
