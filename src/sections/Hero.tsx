import { ArrowDown } from "lucide-react"
import { CustomButton } from "@/components/ui/CustomButton"

const Hero = () => {
  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Tło jako obraz */}
      <div className="absolute inset-0">
        <img 
          src="/images/hero-bg.png" 
          alt="" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cozy-bg/50 via-cozy-bg/80 to-cozy-bg" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        <p className="hero-animated hero-delay-1 text-cozy-gold text-sm uppercase tracking-[0.2em] font-medium mb-6">Software · AI · Trading systems</p>
        <h1 className="hero-animated hero-delay-2 text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-8">
          <span className="block text-cozy-cream font-display">Cześć, jestem</span>
          <span className="block text-cozy-gold font-display italic mt-2">Jakub Ociepa</span>
        </h1>
        <p className="hero-animated hero-delay-3 text-cozy-stone text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">Buduję systemy tradingowe, aplikacje AI i automatyzacje łączące różne narzędzia. Rozwijam też wiedzę z cyberbezpieczeństwa.</p>
        <div className="hero-animated hero-delay-4 flex flex-col sm:flex-row gap-4 justify-center">
          <CustomButton variant="gold" size="lg" onClick={scrollToProjects}>Zobacz moje prace</CustomButton>
          <CustomButton variant="outline" size="lg" onClick={scrollToContact}>Napisz do mnie</CustomButton>
        </div>
      </div>
      <div className="hero-animated hero-delay-5 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cozy-muted">
        <span className="text-xs uppercase tracking-wider">Przewiń w dół</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  )
}

export { Hero }
