import { useState, useSyncExternalStore } from "react"

const preferenceKey = "portfolio-motion"
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
const subscribe = (notify: () => void) => {
  reducedMotion.addEventListener("change", notify)
  return () => reducedMotion.removeEventListener("change", notify)
}
const systemAllowsMotion = () => !reducedMotion.matches

const readChoice = () => {
  try {
    const value = localStorage.getItem(preferenceKey)
    if (value === "on" || value === "off") return value === "on"
  } catch {
    // The control still works for this visit when storage is unavailable.
  }
  return null
}

const useMotionPreference = () => {
  const systemEnabled = useSyncExternalStore(subscribe, systemAllowsMotion)
  const [choice, setChoice] = useState(readChoice)
  const enabled = choice ?? systemEnabled

  const toggle = () => {
    setChoice(!enabled)
    try {
      localStorage.setItem(preferenceKey, enabled ? "off" : "on")
    } catch {
      // Keep using the selected setting in memory.
    }
  }

  return { enabled, toggle }
}

export { useMotionPreference }