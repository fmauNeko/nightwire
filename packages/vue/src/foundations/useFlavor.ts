import { computed, effectScope, getCurrentInstance, onMounted, readonly, ref, watch } from 'vue'
import type { App, ComputedRef, Ref } from 'vue'
import type { DarkFlavorName, FlavorName, FlavorPreference, LightFlavorName } from '../types.js'
import {
  defaultFlavor,
  flavors,
  isDarkFlavor,
  isFlavorName,
  isFlavorPreference,
  themeOf,
} from './flavors.js'
import type { FlavorMeta } from './flavors.js'

/** Storage and event names shared with the Astro/Starlight flavor runtime. */
export const FLAVOR_STORAGE_KEY = 'nightwire-flavor'
export const FLAVOR_CHANGE_EVENT = 'nightwire:flavor'

export interface MediaQueryLike {
  readonly matches: boolean
  addEventListener(type: 'change', listener: (event: { matches: boolean }) => void): void
  removeEventListener(type: 'change', listener: (event: { matches: boolean }) => void): void
}

export interface FlavorStorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

/** Earlier page runtimes without `resolve` accept only concrete flavors. */
export interface FlavorRuntimeLike {
  getFlavor(): string
  setFlavor(flavor: FlavorPreference): void
  resolve?(): string
}

export interface UseFlavorOptions {
  readonly defaults?: { readonly dark?: DarkFlavorName; readonly light?: LightFlavorName }
  readonly defaultFlavor?: FlavorPreference
  readonly storageKey?: string
  readonly storage?: FlavorStorageLike | null
  readonly target?: HTMLElement | (() => HTMLElement | null) | null
  readonly matchMedia?: (query: string) => MediaQueryLike | null
  readonly runtime?: FlavorRuntimeLike | null
}

export interface UseFlavorReturn {
  readonly flavor: Readonly<Ref<FlavorPreference>>
  readonly resolvedFlavor: ComputedRef<FlavorName>
  readonly isDark: ComputedRef<boolean>
  readonly flavors: readonly FlavorMeta[]
  setFlavor(preference: FlavorPreference): void
}

interface FlavorState extends UseFlavorReturn {
  start(): void
  stop(): void
}

const LIGHT_SCHEME = '(prefers-color-scheme: light)'

function withStorage<T>(operation: () => T): T | undefined {
  try {
    return operation()
  } catch (error) {
    if (!(error instanceof DOMException)) throw error
  }
}

function readWindowRuntime(): FlavorRuntimeLike | null {
  const candidate: unknown = Reflect.get(window, 'nightwire')
  if (typeof candidate !== 'object' || candidate === null) return null
  const getFlavor: unknown = Reflect.get(candidate, 'getFlavor')
  const setFlavor: unknown = Reflect.get(candidate, 'setFlavor')
  const resolve: unknown = Reflect.get(candidate, 'resolve')
  if (typeof getFlavor !== 'function' || typeof setFlavor !== 'function') return null
  return {
    getFlavor: () => String(getFlavor.call(candidate)),
    setFlavor: (preference) => {
      setFlavor.call(candidate, preference)
    },
    ...(typeof resolve === 'function' && { resolve: () => String(resolve.call(candidate)) }),
  }
}

function createFlavorState(options: UseFlavorOptions): FlavorState {
  const scope = effectScope(true)
  const flavor = ref<FlavorPreference>(options.defaultFlavor ?? 'auto')
  const systemLight = ref(false)
  const runtimeResolution = ref<FlavorName>()
  const systemFlavor = computed(() =>
    systemLight.value
      ? (options.defaults?.light ?? 'lumen')
      : (options.defaults?.dark ?? defaultFlavor),
  )
  const resolvedFlavor = computed(
    () => runtimeResolution.value ?? (flavor.value === 'auto' ? systemFlavor.value : flavor.value),
  )
  const isDark = computed(() => isDarkFlavor(resolvedFlavor.value))
  const storageKey = options.storageKey ?? FLAVOR_STORAGE_KEY
  let started = false
  let explicitlySet = false
  let applyingSystemFlavor = false
  let runtime: FlavorRuntimeLike | null = null
  let media: MediaQueryLike | null = null

  function syncFrom(preference: FlavorPreference, resolved: unknown) {
    flavor.value = preference
    runtimeResolution.value = isFlavorName(resolved) ? resolved : undefined
    if (preference === 'auto' && isFlavorName(resolved)) systemLight.value = !isDarkFlavor(resolved)
  }

  function onDocumentChange(event: Event) {
    if (applyingSystemFlavor || !(event instanceof CustomEvent)) return
    const detail: unknown = event.detail
    if (typeof detail !== 'object' || detail === null) return
    const preference: unknown = Reflect.get(detail, 'flavor')
    if (isFlavorPreference(preference)) syncFrom(preference, Reflect.get(detail, 'resolved'))
  }

  function followSystemWithLegacyRuntime() {
    if (!runtime || runtime.resolve || flavor.value !== 'auto') return
    // The concrete-only runtime dispatches synchronously; do not treat our own update as a manual choice.
    applyingSystemFlavor = true
    try {
      runtime.setFlavor(systemFlavor.value)
    } finally {
      applyingSystemFlavor = false
    }
  }

  function onMediaChange(event: { matches: boolean }) {
    systemLight.value = event.matches
    if (!runtime || flavor.value === 'auto') runtimeResolution.value = undefined
    followSystemWithLegacyRuntime()
  }

  function setFlavor(preference: FlavorPreference) {
    explicitlySet = true
    if (runtime && (runtime.resolve || preference !== 'auto')) {
      runtime.setFlavor(preference)
      const current = runtime.getFlavor()
      if (isFlavorPreference(current)) syncFrom(current, runtime.resolve?.())
      return
    }
    syncFrom(preference, undefined)
    followSystemWithLegacyRuntime()
  }

  function apply() {
    const target = options.target === undefined ? document.documentElement : options.target
    const element = typeof target === 'function' ? target() : target
    if (!element) return
    const theme = themeOf(resolvedFlavor.value)
    element.dataset['flavor'] = resolvedFlavor.value
    element.dataset['theme'] = theme
    element.style.colorScheme = theme
  }

  function start() {
    if (started || typeof window === 'undefined' || typeof document === 'undefined') return
    started = true
    document.addEventListener(FLAVOR_CHANGE_EVENT, onDocumentChange)
    runtime = options.runtime === undefined ? readWindowRuntime() : options.runtime
    if (!runtime?.resolve) {
      const matchMedia = options.matchMedia ?? ((query: string) => window.matchMedia(query))
      media = matchMedia(LIGHT_SCHEME)
      if (media) {
        systemLight.value = media.matches
        media.addEventListener('change', onMediaChange)
      }
    }
    if (runtime) {
      if (explicitlySet) {
        setFlavor(flavor.value)
      } else {
        const current = runtime.getFlavor()
        syncFrom(isFlavorPreference(current) ? current : 'auto', runtime.resolve?.())
      }
      return
    }
    const storage =
      options.storage === undefined ? withStorage(() => window.localStorage) : options.storage
    if (storage && !explicitlySet) {
      const stored = withStorage(() => storage.getItem(storageKey))
      if (isFlavorPreference(stored)) flavor.value = stored
    }
    scope.run(() => {
      watch(resolvedFlavor, apply, { immediate: true, flush: 'sync' })
      if (storage)
        watch(
          flavor,
          (preference) => {
            withStorage(() => storage.setItem(storageKey, preference))
          },
          { flush: 'sync' },
        )
    })
  }

  function stop() {
    if (started) document.removeEventListener(FLAVOR_CHANGE_EVENT, onDocumentChange)
    media?.removeEventListener('change', onMediaChange)
    scope.stop()
  }

  return { flavor: readonly(flavor), resolvedFlavor, isDark, flavors, setFlavor, start, stop }
}

const statesByApp = new WeakMap<App, FlavorState>()
let detachedState: FlavorState | undefined

/** A theme controller shared within one app. The first call supplies the app's options. */
export function useFlavor(options: UseFlavorOptions = {}): UseFlavorReturn {
  const instance = getCurrentInstance()
  if (!instance) {
    if (typeof window === 'undefined') return createFlavorState(options)
    detachedState ??= createFlavorState(options)
    detachedState.start()
    return detachedState
  }
  const app = instance.appContext.app
  let state = statesByApp.get(app)
  if (!state) {
    const created = createFlavorState(options)
    state = created
    statesByApp.set(app, created)
    app.onUnmount(() => {
      created.stop()
      statesByApp.delete(app)
    })
  }
  onMounted(state.start)
  return state
}
