import { useState } from 'react'
import { SectionGrid, SectionTitle, Lane, HeadingPanel } from './ui.jsx'

/*
  Section 12 — FAQ (drop="r", --dx: 0).
  Honest answers tailored to RustyRobo's full-service IT capabilities.
*/
const QA = [
  {
    q: 'What services does RustyRobo offer?',
    a: 'We provide end-to-end digital and IT services across five areas: Digital Product Design (UI/UX, research, prototyping, design systems), Software & App Development (web, mobile, custom software), AI & Data Solutions, Cloud & Infrastructure (cloud services, DevOps), and Business & Growth Solutions (branding, digital marketing, IT consulting).',
  },
  {
    q: 'What types of businesses do you work with?',
    a: 'We partner with startups and founders launching new digital products, growing businesses expanding their platforms, and established companies modernizing legacy systems and internal operations.',
  },
  {
    q: 'Can you develop a complete digital product?',
    a: 'Yes. We handle the complete product lifecycle — from initial discovery, strategy and UX/UI design through frontend, backend, mobile, AI integration, cloud deployment and post-launch support.',
  },
  {
    q: 'Do you provide both design and development?',
    a: 'Yes. Our design and engineering practices work as one team so prototypes, design systems and visual branding translate directly into production web, mobile and custom software builds.',
  },
  {
    q: 'How does your project process work?',
    a: 'We follow five clear stages: Discover (understand goals and users), Strategize (define scope and architecture), Design (create interfaces and product experience), Develop (build, test and refine), and Launch & Support (deploy and iterate where agreed).',
  },
  {
    q: 'How can I get a project estimate?',
    a: 'Reach out via Start a Project or Schedule a Call to share your goals and requirements. After an initial discovery conversation, we prepare a clear scope, recommended approach and transparent proposal.',
  },
  {
    q: 'Do you provide ongoing maintenance and support?',
    a: 'Yes. Following launch, we offer ongoing maintenance, cloud monitoring, feature iterations and technical support structured around your operational needs.',
  },
  {
    q: 'Can we start with a single service or discovery phase?',
    a: 'Yes. You can begin with a focused engagement — such as product discovery, UI/UX design, an AI prototype or an architecture review — and expand into full implementation when ready.',
  },
]

function Item({ item, id, open, onToggle }) {
  return (
    <li className={`fq-item ${open ? 'is-open' : ''}`}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={`${id}-a`} id={`${id}-q`} onClick={onToggle}>
          <span>{item.q}</span>
          <span className="fq-plus" aria-hidden="true" />
        </button>
      </h3>
      <div className="fq-a" id={`${id}-a`} role="region" aria-labelledby={`${id}-q`}>
        <div><p>{item.a}</p></div>
      </div>
    </li>
  )
}

export default function Faq() {
  const [open, setOpen] = useState({ l: 0, r: -1 })
  const cols = [['l', QA.slice(0, 4)], ['r', QA.slice(4)]]
  return (
    <section id="faq" className="sec sec-faq" data-section="faq" aria-labelledby="faq-title">
      <SectionGrid rows={[160, 336]} lines={[640, 1223]} />
      <Lane id="faq" drop="r" index="11" label="Questions" />

      <SectionTitle className="fq-t" title="Frequently asked questions." sub="Everything you need to know about working with RustyRobo" />
      <HeadingPanel id="faq-title" text="FAQ" className="fq-panel" />

      {cols.map(([side, items]) => (
        <ul key={side} className={`fq-col fq-${side}`} data-port="faq">
          {items.map((item, i) => (
            <Item
              key={item.q}
              item={item}
              id={`faq-${side}${i}`}
              open={open[side] === i}
              onToggle={() => setOpen((o) => ({ ...o, [side]: o[side] === i ? -1 : i }))}
            />
          ))}
        </ul>
      ))}
    </section>
  )
}
