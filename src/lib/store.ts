import { browser } from '$app/env'
import { writable } from 'svelte/store'
import type { Writable } from 'svelte/store'

interface Prefs {
  darkTheme?: boolean
}

const loadPrefs = (): Prefs => {
  if (!browser) return {}
  try {
    return JSON.parse(window.localStorage['prefs'] || '{}') ?? {}
  } catch {
    return {}
  }
}

const storage = loadPrefs()
const prefersDark = browser && window.matchMedia('(prefers-color-scheme: dark)').matches

// A saved choice wins; otherwise follow the system setting
export const darkTheme: Writable<boolean> = writable(storage.darkTheme ?? prefersDark)
export const modalViewed: Writable<boolean> = writable(false)

let initialized = false
darkTheme.subscribe((value) => {
  if (!browser) return
  document.documentElement.classList.toggle('dark', value)
  // Only persist once the user actually toggles, so the system setting is followed until then
  if (initialized) {
    storage.darkTheme = value
    window.localStorage['prefs'] = JSON.stringify(storage)
  }
  initialized = true
})
