import {
  computed,
  inject,
  provide,
  shallowRef,
  type Component,
  type ComputedRef,
  type InjectionKey,
} from 'vue'
import type { ToastVariants } from '../../../theme/toast.js'

export type NwToastIntent = NonNullable<ToastVariants['intent']>

export interface NwToastActionOptions {
  /** Visible label; also the alternative text announced to screen readers. */
  readonly label: string
  /** Runs when the action is pressed; the toast closes afterwards. */
  readonly onClick: () => void
}

export interface NwToastOptions {
  readonly title: string
  readonly description?: string
  /** @default 'primary' */
  readonly intent?: NwToastIntent
  /** Visible time in ms (the NwProvider `toastDuration` when omitted). Use `0` to keep it until dismissed. */
  readonly duration?: number
  readonly action?: NwToastActionOptions
  /** Leading icon; defaults to one matching the intent (info, success, warning, danger). */
  readonly icon?: Component
}

export interface NwToastItem extends NwToastOptions {
  readonly id: string
  readonly open: boolean
}

export interface UseToastReturn {
  /** Queues a toast and returns its id. */
  toast: (options: NwToastOptions) => string
  /** Closes the toast with that id, or every toast when called without one. */
  dismiss: (id?: string) => void
  /** Live queue, including toasts that are playing their exit animation (`open: false`). */
  toasts: ComputedRef<readonly NwToastItem[]>
}

/** Delay between a toast closing and its removal from the queue (longer than the exit animation). */
const removeDelayMs = 600

function createToastStore() {
  const queue = shallowRef<readonly NwToastItem[]>([])
  let nextId = 0
  let mountedToasters = 0

  function scheduleRemoval(ids: readonly string[]): void {
    setTimeout(() => {
      queue.value = queue.value.filter((item) => item.open || !ids.includes(item.id))
    }, removeDelayMs)
  }

  function close(ids: readonly string[]): void {
    if (ids.length === 0) return
    queue.value = queue.value.map((item) =>
      ids.includes(item.id) ? { ...item, open: false } : item,
    )
    scheduleRemoval(ids)
  }

  return {
    items: computed(() => queue.value),
    toast(options: NwToastOptions): string {
      const id = `nw-toast-${++nextId}`
      queue.value = [...queue.value, { ...options, id, open: true }]
      return id
    },
    dismiss(id?: string): void {
      close(
        queue.value
          .filter((item) => item.open && (id === undefined || item.id === id))
          .map((item) => item.id),
      )
    },
    setOpen(id: string, open: boolean): void {
      if (open) return
      close([id])
    },
    attach(): void {
      mountedToasters += 1
    },
    /** The queue is dropped with the last toaster so toasts never outlive their viewport. */
    detach(): void {
      mountedToasters -= 1
      if (mountedToasters === 0) queue.value = []
    },
  }
}

const toastKey: InjectionKey<ReturnType<typeof createToastStore>> = Symbol('Nightwire toasts')

/** Gives every NwProvider its own toast queue. */
export function provideToasts(): void {
  provide(toastKey, createToastStore())
}

/** Internal bookkeeping for NwToaster; not part of the public API. */
export function useToastStore() {
  const store = inject(toastKey)
  if (!store) throw new Error('useToast requires an ancestor NwProvider')
  return store
}

export function useToast(): UseToastReturn {
  const store = useToastStore()
  return { toast: store.toast, dismiss: store.dismiss, toasts: store.items }
}
