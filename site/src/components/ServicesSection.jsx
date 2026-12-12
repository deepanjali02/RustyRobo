import { motion } from 'framer-motion'
import { SectionGrid, Reveal, Lane, HeadingPanel, ease } from './ui.jsx'
import { SERVICE_CATEGORIES } from '../lib/site.js'

/*
  Section 02 — Our Services (drop="r", --dx: 0).
  Reuses the hairline 3x2 grid & 48x48 animated line-icon language from BeyondCapital.jsx.
*/
function ServiceIcon({ type }) {
  const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' }
  const a = { ...s, className: 'ic-a' }
  const dash = { strokeDasharray: '2.4 3.2' }
  switch (type) {
    case 'design':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="6" y="8" width="24" height="24" rx="2" {...s} />
          <rect x="18" y="16" width="24" height="24" rx="2" {...a} className="ic-a an-bob" />
          <circle cx="13" cy="15" r="2" fill="currentColor" />
          <circle cx="30" cy="28" r="2.5" className="ic-af an-pulse" />
        </svg>
      )
    case 'software':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="5" y="9" width="38" height="30" rx="2.5" {...s} />
          <path d="M5 16h38" {...s} />
          <path d="M17 24l-5 4 5 4M31 24l5 4-5 4" {...s} />
          <path d="M26 22l-4 12" {...a} className="ic-a an-bob" />
        </svg>
      )
    case 'ai':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="14" {...s} {...dash} className="an-spin" />
          <circle cx="24" cy="24" r="5" {...a} className="ic-a an-pulse" />
          <path d="M24 6v4M24 38v4M6 24h4M38 24h4M11 11l3 3M34 34l3 3M37 11l-3 3M14 34l-3 3" {...s} />
        </svg>
      )
    case 'cloud':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M14 34h21a7 7 0 0 0 1.4-13.8A10 10 0 0 0 17 17.5 8 8 0 0 0 14 34Z" {...s} />
          <path d="M17 40h14" {...s} {...dash} className="an-march" />
          <circle cx="24" cy="25" r="2.6" className="ic-af an-pulse" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M8 38h32" {...s} />
          <path d="M13 38V26M21 38V20M29 38V14M37 38V9" {...s} className="an-bar" />
          <path d="M10 22l11-8 7 4 9-9" {...a} className="ic-a an-draw-down" />
          <circle cx="37" cy="9" r="2.5" className="ic-af an-pulse" />
        </svg>
      )
  }
}

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="sec sec-services" data-section="services" aria-labelledby="services-title">
      <SectionGrid rows={[160, 336, 616, 896]} lines={[445.7, 834.3, 1223]} />
      <Lane id="services" drop="r" index="01" label="Our services" />

      <HeadingPanel id="services-title" text="OUR SERVICES" className="bc-panel" />
      <Reveal className="bc-intro" delay={0.1}>
        <h3 className="bc-intro-t"><span className="bullet" aria-hidden="true" />Technology that moves businesses forward.</h3>
        <p>From early product discovery and design to full-stack engineering, AI, cloud infrastructure and growth advisory — structured into five core practices.</p>
      </Reveal>

      <ol className="bc-problems sv-grid">
        {SERVICE_CATEGORIES.map((cat, i) => (
          <motion.li
            key={cat.id}
            id={cat.id}
            className="bc-problem sv-card"
            data-port={i < 3 ? 'services' : undefined}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 + Math.floor(i / 3) * 0.12 }}
          >
            <span className="bc-p-num">{cat.num}</span>
            <span className="bc-p-icon"><ServiceIcon type={cat.icon} /></span>
            <h4 className="bc-p-title sv-title">{cat.title}</h4>
            <p className="sv-summary">{cat.summary}</p>
            <ul className="sv-items">
              {cat.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a
              href={`#${cat.id}`}
              className="sv-link"
              onClick={(e) => {
                e.preventDefault()
                onSelectService?.(cat)
              }}
            >
              Service details <span aria-hidden="true">→</span>
            </a>
            <span className="bc-p-bar" aria-hidden="true" />
          </motion.li>
        ))}

        <motion.li
          className="bc-problem sv-card sv-card-all"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 0.8, ease, delay: 0.28 }}
        >
          <span className="bc-p-num">10</span>
          <span className="sv-all-kicker">Full-Service Scope</span>
          <h4 className="bc-p-title sv-title">Explore all capabilities</h4>
          <p className="sv-summary">See how our ten specialized disciplines combine across startups, growing teams and established enterprises.</p>
          <a className="btn sv-all-btn" href="#capabilities">
            <span className="btn-label">View 10 Capabilities</span>
          </a>
          <span className="bc-p-bar" aria-hidden="true" />
        </motion.li>
      </ol>
    </section>
  )
}
