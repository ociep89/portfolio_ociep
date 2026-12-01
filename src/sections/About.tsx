import { SectionWrapper } from "@/components/SectionWrapper"

const SKILL_GROUPS = [
  { area: "Aplikacje i infrastruktura", tools: "React, TypeScript, Rust / Tauri, FastAPI, SQLite, Linux" },
  { area: "Automatyzacja", tools: "Python, n8n, integracje API, IMAP" },
  { area: "AI i uczenie maszynowe", tools: "LLM API, scikit-learn, inżynieria cech, Whisper / TTS" },
  { area: "Systemy tradingowe", tools: "MT5 / MQL5, scoring rynku, zarządzanie ryzykiem" },
  { area: "Bezpieczeństwo (w nauce)", tools: "PortSwigger, TryHackMe, MITRE ATT&CK, Splunk" },
]

const About = () => {
  return (
    <SectionWrapper
      id="about"
      aria-labelledby="about-title"
      className="border-t border-cozy-border/60"
      contentClassName="py-16 md:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 xl:gap-24">
        <div>
          <p className="mb-4 text-sm font-medium text-cozy-gold">O mnie</p>
          <h2
            id="about-title"
            className="mb-6 max-w-[16ch] text-balance font-display text-[clamp(2rem,4vw,3.75rem)] leading-[1.1] tracking-tight text-cozy-cream"
          >
            Chcę wiedzieć, jak działa system.
          </h2>
          <div className="max-w-[46ch] space-y-4 leading-relaxed text-cozy-stone md:text-lg">
            <p>
              Zaczynałem od grafiki komputerowej. Dziś projektuję interfejsy i piszę kod
              dla aplikacji AI, automatyzacji i systemów do analizy rynku.
            </p>
            <p>
              Interesuje mnie cały przepływ, od danych wejściowych po to, co widzi użytkownik.
              Na ćwiczeniach z cyberbezpieczeństwa poznaję też, gdzie taki system może zawieść.
            </p>
          </div>
        </div>

        <section id="skills" aria-labelledby="skills-title" className="min-w-0">
          <h3 id="skills-title" className="mb-4 font-display text-2xl text-cozy-cream md:text-3xl">
            Technologie i umiejętności
          </h3>
          <dl className="divide-y divide-cozy-border/60 border-y border-cozy-border/60">
            {SKILL_GROUPS.map(({ area, tools }) => (
              <div
                key={area}
                className="grid gap-1 py-3.5 text-sm leading-relaxed sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-4"
              >
                <dt className="font-medium text-cozy-cream">{area}</dt>
                <dd className="text-cozy-stone">{tools}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </SectionWrapper>
  )
}

export { About }
