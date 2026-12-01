import { Mail, Download, Github, Linkedin } from "lucide-react"
import { SectionWrapper } from "@/components/SectionWrapper"
import { CustomButton } from "@/components/ui/CustomButton"
import { AnimatedSection } from "@/components/AnimatedSection"
import { siteData } from "@/data/siteData"

const Contact = () => {
  const { email, github, linkedin } = siteData.contact

  return (
    <SectionWrapper id="contact">
      <div className="text-center">
        <AnimatedSection>
          <p className="text-cozy-copper uppercase tracking-wider mb-4 text-sm font-medium">04 / KONTAKT</p>
          <h2 className="mb-8">
            <span className="block font-display text-cozy-cream text-4xl md:text-5xl mb-2">
              Szukam kolejnego wyzwania.
            </span>
            <span className="block font-display text-cozy-gold text-4xl md:text-5xl italic">
              Porozmawiajmy.
            </span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={2}>
          <p className="text-cozy-stone max-w-xl mx-auto mb-12 text-lg">
            Interesują mnie projekty związane z automatyzacją, aplikacjami AI,
            systemami tradingowymi i rozwojem oprogramowania. Cyberbezpieczeństwo
            to obszar, w którym aktualnie poszerzam wiedzę.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={3} className="flex flex-col sm:flex-row gap-4 justify-center">
          <CustomButton variant="gold" size="lg" className="w-full sm:w-auto">
            <Mail className="w-5 h-5" /> Napisz do mnie
          </CustomButton>
          <CustomButton variant="outline" size="lg" className="w-full sm:w-auto">
            <Download className="w-5 h-5" /> Pobierz CV
          </CustomButton>
        </AnimatedSection>

        <AnimatedSection delay={4} className="flex justify-center gap-6 mt-16">
          {[
            { Icon: Github, label: "GitHub Profile", href: github },
            { Icon: Linkedin, label: "LinkedIn Profile", href: linkedin },
            { Icon: Mail, label: "Wyślij Email", href: `mailto:${email}` }
          ].map(({ Icon, label, href }, i) => (
            <a
              key={i}
              href={href}
              aria-label={label}
              className="text-cozy-muted hover:text-cozy-gold transition-colors duration-300 rounded p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cozy-gold"
            >
              <Icon size={24} aria-hidden="true" />
            </a>
          ))}
        </AnimatedSection>
      </div>
    </SectionWrapper>
  )
}

export { Contact }
