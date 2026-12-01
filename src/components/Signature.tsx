import { useId, useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Centerlines follow the supplied ink. Wider strokes expose the feathered edges
// of the original without replacing the shape or pressure variation of the nib.
const penStrokes = [
  { d: "M602 202 C615 163 579 156 524 179 C491 191 458 209 420 233", width: 35, time: 0.32, ease: "sine.inOut" },
  { d: "M420 233 C314 300 236 396 212 476 C184 565 214 606 272 604", width: 37, time: 0.41, ease: "power1.out" },
  { d: "M272 604 C358 608 463 547 548 470 C617 408 670 342 697 271 C708 243 716 216 712 192", width: 42, time: 0.46, ease: "sine.inOut" },
  { d: "M712 192 C714 143 679 104 628 107 C558 106 461 145 372 207 C304 253 243 309 226 352", width: 38, time: 0.41, ease: "power1.out" },
  { d: "M544 470 C620 412 722 358 778 338 C803 328 818 340 805 362", width: 37, time: 0.26, ease: "sine.inOut" },
  { d: "M721 361 C695 389 665 428 679 462 C688 492 742 476 800 440 C845 412 897 384 937 344", width: 40, time: 0.29, ease: "sine.inOut" },
  { d: "M937 344 C910 370 883 412 898 432 C914 451 972 423 1017 406", width: 37, time: 0.19, ease: "power1.inOut" },
  { d: "M1017 406 C1057 384 1097 359 1112 337 C1130 308 1094 313 1070 335 C1038 361 1005 402 1024 430 C1039 449 1071 443 1124 416 C1190 383 1236 340 1280 289", width: 38, time: 0.34, ease: "sine.inOut" },
  { d: "M1280 289 C1236 358 1190 423 1149 487 C1106 554 1073 620 1060 656 C1078 635 1112 566 1151 509 C1211 416 1260 332 1318 306 C1353 291 1376 298 1362 341 C1350 379 1318 403 1284 417 C1257 428 1222 444 1227 428 C1235 413 1264 408 1312 402", width: 43, time: 0.43, ease: "sine.inOut" },
  { d: "M1312 402 C1395 420 1510 387 1645 353 S1892 294 1980 294 C2036 294 2065 306 2085 321", width: 34, time: 0.24, ease: "power1.inOut" },
  { d: "M987 247 Q982 253 976 266", width: 32, time: 0.09, ease: "power1.out" },
] as const

const Signature = ({ motionEnabled }: { motionEnabled: boolean }) => {
  const drawing = useRef<SVGSVGElement>(null)
  const id = useId()
  const originalInk = `${id}-original`
  const drawnInk = `${id}-drawn`

  useGSAP(() => {
    if (!motionEnabled || !drawing.current) return

    const strokes = gsap.utils.toArray<SVGPathElement>("[data-signature-stroke]", drawing.current)
    const completeInk = drawing.current.querySelector("[data-signature-complete]")
    gsap.set(strokes, {
      attr: { "stroke-dasharray": "1 1", "stroke-dashoffset": 1 },
      opacity: 0,
    })
    gsap.set(completeInk, { opacity: 0 })

    const writing = gsap.timeline({
      scrollTrigger: {
        trigger: drawing.current,
        start: "top 88%",
        once: true,
      },
    })

    strokes.forEach((stroke, index) => {
      const { time, ease } = penStrokes[index]
      const penLift = index === 4 || index === 10
      const start = penLift ? "+=0.025" : ">"
      writing
        .set(stroke, { opacity: 1 }, start)
        .to(stroke, { attr: { "stroke-dashoffset": 0 }, duration: time, ease }, "<")
    })

    writing.to(completeInk, { opacity: 1, duration: 0.1, ease: "sine.out" })
    writing.duration(3.5)
  }, { scope: drawing, dependencies: [motionEnabled], revertOnUpdate: true })

  return (
    <svg
      ref={drawing}
      className="contact-signature"
      viewBox="185 85 1910 596"
      role="img"
      aria-label="Odręczny podpis Jakuba Ociepy"
    >
      <defs>
        <mask id={originalInk} maskUnits="userSpaceOnUse" x="0" y="0" width="2172" height="724" style={{ maskType: "alpha" }}>
          <image href="/images/signature-ociep.png" width="2172" height="724" />
        </mask>
        <mask id={drawnInk} maskUnits="userSpaceOnUse" x="0" y="0" width="2172" height="724">
          <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
            {penStrokes.map(({ d, width }, index) => (
              <path key={index} data-signature-stroke="" d={d} strokeWidth={width} pathLength={1} />
            ))}
          </g>
          <rect data-signature-complete="" width="2172" height="724" fill="#fff" />
        </mask>
      </defs>
      <g mask={`url(#${originalInk})`}>
        <rect width="2172" height="724" fill="currentColor" mask={`url(#${drawnInk})`} />
      </g>
    </svg>
  )
}

export { Signature }
