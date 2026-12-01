import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { Hero } from "@/sections/Hero"
import { Projects } from "@/sections/Projects"
import { About } from "@/sections/About"
import { Contact } from "@/sections/Contact"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { useAnchorScroll } from "@/hooks/useAnchorScroll"
import "./App.css"

gsap.registerPlugin(ScrollTrigger, useGSAP)

function App() {
  const main = useRef<HTMLElement>(null)

  const { enabled: motionEnabled, toggle: toggleMotion } = useMotionPreference()
  const scrollToAnchor = useAnchorScroll(motionEnabled)

  useGSAP(() => {
    if (!motionEnabled) return

    gsap.timeline({ defaults: { ease: "power3.out" } })
      .fromTo(".opening-light img", { scale: 1.18, filter: "saturate(.85) brightness(.6)" }, {
        scale: 1,
        filter: "saturate(.85) brightness(1)",
        duration: 1.75,
        clearProps: "transform,filter",
      }, 0)
      .fromTo(".opening-flare", { xPercent: -58, opacity: 0 }, {
        keyframes: [
          { xPercent: -14, opacity: 0.9, duration: 0.62, ease: "power2.out" },
          { xPercent: 28, opacity: 0, duration: 0.92, ease: "power2.inOut" },
        ],
      }, 0)
      .fromTo(".opening-name span", { y: 58, clipPath: "inset(104% -20% -30%)" }, {
        y: 0,
        clipPath: "inset(-20% -20% -30%)",
        duration: 1.05,
        stagger: 0.17,
        clearProps: "transform,clipPath",
      }, 0.14)
      .from(".opening-description, .opening-actions", {
        y: 15,
        opacity: 0.4,
        duration: 0.55,
        stagger: 0.09,
        clearProps: "transform,opacity",
      }, 0.6)

    gsap.to(".opening-light", {
      yPercent: 26,
      scale: 1.1,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })

    for (const screen of gsap.utils.toArray<HTMLElement>(".featured-work__screen", main.current)) {
      gsap.fromTo(screen, {
        opacity: 0.56,
        clipPath: "inset(0% 5% 72% round 6px)",
        y: 26,
      }, {
        opacity: 1,
        clipPath: "inset(0% 0% 0% round 0px)",
        y: 0,
        duration: 1,
        ease: "power3.out",
        clearProps: "transform,clipPath,opacity",
        scrollTrigger: {
          trigger: screen,
          start: "top 92%",
          once: true,
        },
      })
    }
  }, { scope: main, dependencies: [motionEnabled], revertOnUpdate: true })

  return (
    <div className="portfolio" data-motion={motionEnabled ? "on" : "off"} onClick={scrollToAnchor}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-cozy-gold focus:text-cozy-bg focus:font-bold rounded"
      >
        Przejdź do treści
      </a>
      <Navigation />
      <main id="main-content" ref={main} tabIndex={-1}>
        <Hero motionEnabled={motionEnabled} onToggleMotion={toggleMotion} />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
