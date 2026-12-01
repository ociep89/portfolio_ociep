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
import "./App.css"

gsap.registerPlugin(ScrollTrigger, useGSAP)

function App() {
  const main = useRef<HTMLElement>(null)

  useGSAP(() => {
    const motion = gsap.matchMedia()

    motion.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      gsap.to(".opening-light", {
        yPercent: 20,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })

      gsap.fromTo("[data-featured-media]", { y: 54, scale: 0.96 }, {
        y: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#golddigger .featured-work__heading",
          start: "bottom 98%",
          end: "bottom 42%",
          scrub: true,
        },
      })
    })

    return () => motion.revert()
  }, { scope: main })

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-cozy-gold focus:text-cozy-bg focus:font-bold rounded"
      >
        Przejdź do treści
      </a>
      <Navigation />
      <main id="main-content" ref={main} tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
