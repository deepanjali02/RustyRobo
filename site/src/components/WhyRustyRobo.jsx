import { useState } from 'react'
import Display from './Display.jsx'
import { SectionGrid, Reveal, SectionTitle, FeatureCard, Lane, HeadingPanel } from './ui.jsx'
import { IsoIcon, WHY_SCENES } from './IsoIcon.jsx'
import { Chevron } from './icons.jsx'

/*
  Section 06 — Why RustyRobo (drop="r", --dx: 0).
  Evolves Incubation.jsx's layout and FeatureCard + IsoIcon carousel for RustyRobo's
  six technology partnership pillars.
*/
const PILLARS = [
  { label: <>Design-led<br />thinking</>, icon: WHY_SCENES.designLed, scene: 'design' },
  { label: <>Technology &amp;<br />engineering depth</>, icon: WHY_SCENES.engineering, scene: 'develop' },
  { label: <>Business-focused<br />problem-solving</>, icon: WHY_SCENES.business, scene: 'prove' },
  { label: <>Collaborative<br />working</>, icon: WHY_SCENES.collaborative, scene: 'collab' },
  { label: <>End-to-end<br />digital services</>, icon: WHY_SCENES.endToEnd, scene: 'endtoend' },
  { label: <>Scalable<br />solutions</>, icon: WHY_SCENES.scalable, scene: 'scalable' },
]

export default function WhyRustyRobo({ onOpenInquiry }) {
  const [i, setI] = useState(0)
  const max = PILLARS.length - 2
  return (
    <section id="why" className="sec sec-incub" data-section="why" aria-labelledby="why-title">
      <SectionGrid rows={[160, 335, 493, 782]} lines={[348.5, 640, 931.5, 1223]} />
      <Lane id="why" drop="r" index="05" label="Why RustyRobo" />

      <Reveal className="in-cohort" y={0}>
        <div className="in-cohort-main">
          <span className="in-cohort-label">Who we partner with</span>
          <Display text="04" title="4 partner profiles" track={12} className="in-cohort-date" />
        </div>
        <ul className="in-cohort-facts">
          <li><span className="in-tick" aria-hidden="true" />Startups &amp; founders</li>
          <li><span className="in-tick" aria-hidden="true" />Growing businesses</li>
          <li><span className="in-tick" aria-hidden="true" />Established companies</li>
          <li><span className="in-tick" aria-hidden="true" />Digital modernization</li>
        </ul>
      </Reveal>
      <HeadingPanel id="why-title" text="WHY RUSTYROBO" className="in-panel" />

      <SectionTitle className="in-t1" title="A technology partner from idea to execution." sub="Six principles behind how we build" />
      <SectionTitle className="in-t2" title="Built around your stage" sub="Start focused or engage end-to-end" />

      <div className="in-cards" data-port="why" aria-roledescription="carousel" aria-label="Why partner with RustyRobo">
        <div className="in-cards-track" style={{ transform: `translateX(calc(var(--card) * ${-i}))` }}>
          {PILLARS.map((s, k) => (
            <FeatureCard key={k} index={String(k + 1).padStart(2, '0')} icon={<IsoIcon boxes={s.icon} scene={s.scene} label="" />} label={s.label} />
          ))}
        </div>
      </div>
      <div className="in-arrows">
        <button type="button" aria-label="Previous" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0}>
          <Chevron dir="left" />
        </button>
        <button type="button" aria-label="Next" onClick={() => setI((v) => Math.min(max, v + 1))} disabled={i === max}>
          <Chevron dir="right" />
        </button>
      </div>

      <Reveal className="in-copy" delay={0.1}>
        <p>
          Whether you are a founder validating a new product, a growing business expanding digital
          channels or an established company modernizing core systems, we pair design-led thinking
          with practical engineering and collaborative delivery.
        </p>
      </Reveal>
      <Reveal className="in-cta" delay={0.2}>
        <button type="button" className="btn btn-block" onClick={() => onOpenInquiry?.('project')}>
          <span className="btn-label">Start a Project</span>
        </button>
      </Reveal>
    </section>
  )
}
