import { ArrowUpRight, Mail } from "lucide-react"
import { siteData } from "@/data/siteData"

const Contact = () => {
  const { email, github, linkedin } = siteData.contact

  return (
    <section id="contact" className="contact-band" aria-labelledby="contact-title">
      <div className="site-shell contact-inner">
        <h2 id="contact-title">Porozmawiajmy.</h2>
        <div>
          <p>Chętnie porozmawiam o pracy przy automatyzacji, aplikacjach AI i systemach tradingowych.</p>
          <div className="contact-actions">
            <a className="site-action site-action--gold" href={`mailto:${email}`}>
              <Mail size={17} aria-hidden="true" /> Napisz do mnie
            </a>
            <a className="site-action site-action--text" href={github}>
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a className="site-action site-action--text" href={linkedin}>
              LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Contact }
