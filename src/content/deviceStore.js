/**
 * The browser's storage, and who hears about a change in it. Where the browser refuses to store (blocked cookies,
 * no space left), what someone does still works until they close the page.
 */
const unsaved = new Map()
const listeners = new Set()
let version = 0

export function readDevice(key) {
  if (unsaved.has(key)) return unsaved.get(key)
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function deviceKeys() {
  let stored = []
  try {
    stored = Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index))
  } catch {
    /* storage is refused */
  }
  return [...new Set([...stored, ...unsaved.keys()])]
}

export function readDeviceJson(key) {
  try {
    return JSON.parse(readDevice(key))
  } catch {
    return null
  }
}

/** `null` removes it. */
export function writeDevice(key, value) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
    unsaved.delete(key)
  } catch {
    unsaved.set(key, value)
  }
  deviceChanged()
}

export function deviceChanged() {
  version += 1
  for (const listener of listeners) listener()
}

export const deviceVersion = () => version

export function subscribeDevice(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
