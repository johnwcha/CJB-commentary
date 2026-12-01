import { useSyncExternalStore } from 'react'
import { registerSW } from 'virtual:pwa-register'

type InstallPrompt = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}
type PwaState = {
  offline: 'preparing' | 'ready' | 'error' | 'unsupported'
  online: boolean
  installed: boolean
  installPrompt: InstallPrompt | null
  updateReady: boolean
}

let state: PwaState = {
  offline: 'preparing',
  online: navigator.onLine,
  installed: window.matchMedia('(display-mode: standalone)').matches ||
    Boolean((navigator as Navigator & { standalone?: boolean }).standalone),
  installPrompt: null,
  updateReady: false,
}
const listeners = new Set<() => void>()
const set = (patch: Partial<PwaState>) => {
  state = { ...state, ...patch }
  listeners.forEach((listener) => listener())
}
export const usePwa = () => useSyncExternalStore(
  (listener) => { listeners.add(listener); return () => { listeners.delete(listener) } },
  () => state,
)
let applyUpdate: ((reloadPage?: boolean) => Promise<void>) | undefined

export function initializePwa() {
  window.addEventListener('online', () => set({ online: true }))
  window.addEventListener('offline', () => set({ online: false }))
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    set({ installPrompt: event as InstallPrompt })
  })
  window.addEventListener('appinstalled', () => set({ installed: true, installPrompt: null }))
  if (!('serviceWorker' in navigator) || !window.isSecureContext) {
    set({ offline: 'unsupported' })
    return
  }
  applyUpdate = registerSW({
    immediate: true,
    onOfflineReady: () => set({ offline: 'ready' }),
    onNeedRefresh: () => set({ updateReady: true }),
    onRegisterError: () => set({ offline: 'error' }),
    onRegisteredSW(_url, registration) {
      if (!registration) return
      // Activated workers have completed Workbox's full precache installation.
      if (registration.active?.state === 'activated') set({ offline: 'ready' })
      const watch = (worker: ServiceWorker | null) => {
        worker?.addEventListener('statechange', () => {
          if (worker.state === 'activated') set({ offline: 'ready' })
          if (worker.state === 'redundant' && !registration.active) set({ offline: 'error' })
        })
      }
      watch(registration.installing)
      registration.addEventListener('updatefound', () => watch(registration.installing))
      const update = () => { if (navigator.onLine) void registration.update().catch(() => {}) }
      window.setInterval(update, 30 * 60 * 1000)
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') update()
      })
    },
  })
}

export async function installPwa() {
  const prompt = state.installPrompt
  if (!prompt) return
  await prompt.prompt()
  await prompt.userChoice
  set({ installPrompt: null })
}

export const updatePwa = () => applyUpdate?.(true)
