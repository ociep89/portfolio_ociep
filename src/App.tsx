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
      .fromTo(".opening-light", { opacity: 0 }, {
        opacity: 1,
        duration: 2.2,
        ease: "sine.inOut",
        clearProps: "opacity",
      })
      .addLabel("copy")
      .fromTo(".opening-intro", { opacity: 0, y: 8 }, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        clearProps: "opacity,transform",
      }, "copy")
      .fromTo(".opening-name span", { y: 40, clipPath: "inset(104% -20% -30%)" }, {
        y: 0,
        clipPath: "inset(-20% -20% -30%)",
        duration: 0.8,
        stagger: 0.15,
        clearProps: "transform,clipPath",
      }, "copy+=0.12")
      .fromTo(".opening-description, .opening-actions, .opening-motion", { y: 12, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        clearProps: "transform,opacity",
      }, "copy+=0.6")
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
