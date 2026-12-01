import { ArrowUpRight, Copy } from "lucide-react"
import { useState } from "react"
import { Signature } from "@/components/Signature"
import { siteData } from "@/data/siteData"

const Contact = ({ motionEnabled }: { motionEnabled: boolean }) => {
  const { email, github, linkedin } = siteData.contact
  const [copyStatus, setCopyStatus] = useState("")

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus("Adres e-mail skopiowany.")
    } catch {
      setCopyStatus("Zaznacz adres e-mail powyżej i skopiuj go ręcznie.")
    }
  }

  return (
    <section id="contact" className="contact-band" aria-labelledby="contact-title">
      <div className="site-shell contact-inner">
        <div>
          <h2 id="contact-title">Porozmawiajmy</h2>
          <Signature motionEnabled={motionEnabled} />
        </div>
        <div>
          <p className="contact-description">Chętnie porozmawiam o pracy przy automatyzacji, aplikacjach AI i systemach tradingowych.</p>
          <a className="contact-email" href={`mailto:${email}`}>{email}</a>
          <div className="contact-actions">
            <button type="button" className="site-action site-action--gold" onClick={copyEmail}>
              <Copy size={17} aria-hidden="true" /> Kopiuj e-mail
            </button>
            <a className="site-action site-action--text" href={github}>
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a className="site-action site-action--text" href={linkedin}>
              LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <span className="contact-copy-status" role="status">{copyStatus}</span>
        </div>
      </div>
    </section>
  )
}

export { Contact }
