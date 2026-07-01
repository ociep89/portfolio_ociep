import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { Hero } from "@/sections/Hero"
import { About } from "@/sections/About"
import { Skills } from "@/sections/Skills"
import { Projects } from "@/sections/Projects"
import { Stats } from "@/sections/Stats"
import { Contact } from "@/sections/Contact"

function App() {
  return (
    <div className="min-h-screen bg-cozy-bg text-cozy-cream font-body">
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-cozy-gold focus:text-cozy-bg focus:font-bold rounded transition-colors"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
