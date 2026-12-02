import { inject, provide, shallowRef } from 'vue'
import type { InjectionKey } from 'vue'
import type { NwIntent } from './theme.js'

export interface NwToastMessage {
  readonly title: string
  readonly description?: string
  readonly intent?: NwIntent
  readonly duration?: number
}

function createToasts() {
  let nextId = 0
  const messages = shallowRef<readonly (NwToastMessage & { readonly id: number })[]>([])
  return {
    messages,
    add(message: NwToastMessage) {
      const id = ++nextId
      messages.value = [...messages.value, { ...message, id }]
      return id
    },
    dismiss(id: number) {
      messages.value = messages.value.filter((message) => message.id !== id)
    },
  }
}

const toastKey: InjectionKey<ReturnType<typeof createToasts>> = Symbol('Nightwire toasts')

export function provideToasts() {
  provide(toastKey, createToasts())
}

export function useToast() {
  const toasts = inject(toastKey)
  if (!toasts) throw new Error('useToast requires an ancestor NwProvider')
  return toasts
}
