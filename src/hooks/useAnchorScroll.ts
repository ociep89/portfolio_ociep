import { useEffect, useRef, type MouseEvent } from "react"
import { gsap } from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"

gsap.registerPlugin(ScrollToPlugin)

const useAnchorScroll = (motionEnabled: boolean) => {
  const activeScroll = useRef<gsap.core.Tween | null>(null)

  useEffect(() => () => {
    activeScroll.current?.kill()
  }, [motionEnabled])

  return (event: MouseEvent<HTMLDivElement>) => {
    if (
      !motionEnabled || event.defaultPrevented || event.button !== 0 ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
    ) return

    if (!(event.target instanceof Element)) return
    const link = event.target.closest("a[href^='#']")
    const hash = link?.getAttribute("href")
    if (!hash || hash === "#main-content") return

    const target = document.getElementById(hash.slice(1))
    if (!target) return

    event.preventDefault()
    if (location.hash !== hash) history.pushState(null, "", hash)
    activeScroll.current?.kill()

    const header = event.currentTarget.querySelector(".site-header")
    const offset = header?.getBoundingClientRect().height ?? 0

    const keyboardActivation = event.detail === 0

    activeScroll.current = gsap.to(window, {
      duration: 0.9,
      ease: "power2.inOut",
      scrollTo: { y: target, offsetY: offset, autoKill: true },
      onComplete: () => {
        if (keyboardActivation) {
          if (!target.hasAttribute("tabindex")) target.tabIndex = -1
          target.focus({ preventScroll: true })
        }
      },
    })
  }
}

export { useAnchorScroll }