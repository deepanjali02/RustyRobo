import { useState } from 'react'
import Display from './Display.jsx'
import { SectionGrid, Reveal, Lane } from './ui.jsx'
import { LogoMark, XLogo, LinkedIn, Instagram } from './icons.jsx'
import { TICKER_CAPABILITIES } from '../lib/site.js'

/*
  Section 13 — Final CTA & Footer (drop="end", --dx: 0).
  Preserves existing footer geometry, ticker and wordmark while removing outdated ikai.digital links
  and avoiding fabricated email addresses, phone numbers or social URLs.
*/
const NAV = [
  ['Home', '#top'],
  ['Services', '#services'],
  ['Industries', '#industries'],
  ['Our Work', '#work'],
  ['About Us', '#about'],
  ['Insights', '#insights'],
  ['FAQ', '#faq'],
]

function Ticker() {
  return (
    <div className="partners ticker">
      <span className="partners-label">Full-Service IT</span>
      <div className="partners-window">
        <ul className="partners-track">
          {[0, 1].map((k) => TICKER_CAPABILITIES.map((d) => (
            <li key={`${k}-${d}`} aria-hidden={k === 1 || undefined}><span className="tk-item"><span className="tk-dot" aria-hidden="true" />{d}</span></li>
          )))}
        </ul>
      </div>
    </div>
  )
}

export default function Footer({ onOpenInquiry, onOpenPolicy }) {
  const [sent, setSent] = useState(false)
  return (
    <>
      <section id="contact" className="sec sec-cta" data-section="apply" aria-labelledby="cta-title">
        <SectionGrid rows={[160, 490, 680]} lines={[719, 1050]} />
        <Lane id="apply" drop="end" index="12" label="Let’s talk" />
        <span className="sq cta-sq-tl" aria-hidden="true" />
        <span className="sq cta-sq-tr" aria-hidden="true" />
        <Reveal className="cta-head" y={24}>
          <h2 id="cta-title" className="sr-only">Let’s talk</h2>
          <Display text="LET’S TALK." className="cta-type" />
        </Reveal>
        <Reveal className="cta-copy" delay={0.1}>
          <p className="cta-big">Your partner in building what’s next.</p>
          <p>Have an idea or a project in mind? Let’s turn it into a powerful digital solution.</p>
        </Reveal>
        <Reveal className="cta-actions" delay={0.2}>
          <button
            type="button"
            className="btn btn-block"
            data-robot-face="star"
            onClick={() => onOpenInquiry?.('project')}
          >
            <span className="btn-label">Start a Project</span>
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-block"
            onClick={() => onOpenInquiry?.('call')}
          >
            <span className="btn-label">Schedule a Call</span>
          </button>
        </Reveal>
        <Ticker />
      </section>

      <footer className="sec sec-footer">
        <SectionGrid rows={[0, 300]} lane={false} lines={[388, 719, 1050]} />
        <div className="ft-brand">
          <LogoMark className="ft-mark" />
          <p>Full-service IT services &amp; digital technology partner. From strategy and design to engineering and AI.</p>
        </div>
        <nav className="ft-col ft-col-1" aria-label="Footer navigation">
          <h3>Navigation</h3>
          <ul className="ft-nav-cols">{NAV.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
        </nav>
        <div className="ft-col ft-col-2">
          <h3>Connect</h3>
          <p className="ft-label">Project inquiries</p>
          <button type="button" className="ft-email" onClick={() => onOpenInquiry?.('project')}>Start a Project</button>
          <p className="ft-label">Discovery</p>
          <button type="button" className="ft-email" onClick={() => onOpenInquiry?.('call')}>Schedule a Call</button>
          <p className="ft-placeholder-note">[Add official RustyRobo email &amp; phone]</p>
        </div>
        <div className="ft-news">
          <h3>Insights &amp; Updates</h3>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <label className="sr-only" htmlFor="ft-email">Email address</label>
            <input id="ft-email" type="email" required placeholder="Email address" />
            <button className="btn" type="submit"><span className="btn-label">{sent ? 'Subscribed' : 'Subscribe'}</span></button>
          </form>
          <div className="ft-social">
            <a href="#contact" aria-label="RustyRobo X profile (editable placeholder)" title="Add official X URL" onClick={(e) => { e.preventDefault(); onOpenInquiry?.('project') }}><XLogo /></a>
            <a href="#contact" aria-label="RustyRobo LinkedIn profile (editable placeholder)" title="Add official LinkedIn URL" onClick={(e) => { e.preventDefault(); onOpenInquiry?.('project') }}><LinkedIn /></a>
            <a href="#contact" aria-label="RustyRobo Instagram profile (editable placeholder)" title="Add official Instagram URL" onClick={(e) => { e.preventDefault(); onOpenInquiry?.('project') }}><Instagram /></a>
          </div>
        </div>
        <div className="ft-word" aria-hidden="true"><Display text="RustyRobo" track={160} /></div>
        <div className="ft-bar">
          <span><span className="copy-sym">&copy;</span>&nbsp;2026 RustyRobo. All rights reserved.</span>
          <span className="ft-bar-links">
            <button type="button" onClick={() => onOpenPolicy?.('privacy')}>Privacy Policy</button>
            <button type="button" onClick={() => onOpenPolicy?.('terms')}>Terms of Service</button>
          </span>
        </div>
      </footer>
    </>
  )
}
