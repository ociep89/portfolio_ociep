import { useEffect, useRef, useState } from "react"

const useInView = (options?: IntersectionObserverInit) => {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Check if element is already in view on mount
    const checkIfInView = () => {
      const rect = el.getBoundingClientRect()
      const windowHeight = window.innerHeight || document.documentElement.clientHeight
      const windowWidth = window.innerWidth || document.documentElement.clientWidth

      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= windowHeight &&
        rect.right <= windowWidth
      )
    }

    // If already in view, set immediately and return
    if (checkIfInView()) {
      setIsInView(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true)
        observer.unobserve(el) // Animuj raz
      }
    }, {
      threshold: 0.01, // Trigger when 1% of the element is visible
      rootMargin: '-50px 0px', // Trigger 50px before entering viewport
      ...options
    })

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, isInView }
}

export { useInView }