import { useEffect, useId, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const DURATION_MS = 3500
const LAST_INK_TIME = 65535
const EDGE_FADE = 190

const Signature = ({ motionEnabled }: { motionEnabled: boolean }) => {
  const drawing = useRef<HTMLCanvasElement>(null)
  const fallback = useRef<SVGSVGElement>(null)
  const inkId = useId()

  useEffect(() => {
    const canvas = drawing.current
    if (!motionEnabled || !canvas) return

    const showOriginal = () => {
      if (fallback.current) fallback.current.style.visibility = "visible"
    }

    const context = canvas.getContext("2d", { willReadFrequently: true })
    if (!context) {
      showOriginal()
      return
    }

    const map = new Image()
    let trigger: ScrollTrigger | undefined
    let frameRequest = 0

    map.onload = () => {
      canvas.width = map.naturalWidth
      canvas.height = map.naturalHeight
      context.drawImage(map, 0, 0)
      const channels = context.getImageData(0, 0, canvas.width, canvas.height).data
      const frame = context.createImageData(canvas.width, canvas.height)
      const color = getComputedStyle(canvas).color.match(/\d+/g)?.map(Number)
      const [red, green, blue] = color ?? [227, 182, 140]
      const ink: number[] = []
      const times: number[] = []

      // Opaque map pixels store reveal time in R/G and the exact ink alpha in B.
      for (let offset = 0; offset < channels.length; offset += 4) {
        if (!channels[offset + 2]) continue

        ink.push(offset)
        times.push(channels[offset] * 256 + channels[offset + 1])
        frame.data[offset] = red
        frame.data[offset + 1] = green
        frame.data[offset + 2] = blue
      }

      context.clearRect(0, 0, canvas.width, canvas.height)
      trigger = ScrollTrigger.create({
        trigger: canvas,
        start: "top 88%",
        once: true,
        onEnter: () => {
          let startedAt: number | undefined

          const draw = (now: number) => {
            startedAt ??= now
            const progress = Math.min(1, (now - startedAt) / DURATION_MS)
            const time = progress * (LAST_INK_TIME + EDGE_FADE)

            for (let index = 0; index < ink.length; index++) {
              const offset = ink[index]
              const coverage = Math.min(1, Math.max(0, (time - times[index]) / EDGE_FADE))
              frame.data[offset + 3] = channels[offset + 2] * coverage
            }

            context.putImageData(frame, 0, 0)
            if (progress < 1) frameRequest = requestAnimationFrame(draw)
          }

          frameRequest = requestAnimationFrame(draw)
        },
      })    }

    map.onerror = showOriginal
    map.src = "/images/signature-ociep-timing.png"

    return () => {
      map.onload = null
      map.onerror = null
      trigger?.kill()
      cancelAnimationFrame(frameRequest)
    }
  }, [motionEnabled])

  return (
    <div className="contact-signature" role="img" aria-label="Odręczny podpis Jakuba Ociepy">
      <svg
        ref={fallback}
        viewBox="185 85 1910 596"
        style={{ visibility: motionEnabled ? "hidden" : "visible" }}
        aria-hidden="true"
      >
        <defs>
          <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="2172" height="724" style={{ maskType: "alpha" }}>
            <image href="/images/signature-ociep.png" width="2172" height="724" />
          </mask>
        </defs>
        <rect width="2172" height="724" fill="currentColor" mask={`url(#${inkId})`} />
      </svg>
      {motionEnabled && <canvas ref={drawing} aria-hidden="true" />}
    </div>
  )
}

export { Signature }