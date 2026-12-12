import { motion } from 'framer-motion'
import { SectionGrid, Reveal, Lane, HeadingPanel, ease } from './ui.jsx'
import { INDUSTRIES } from '../lib/site.js'

/*
  Section 05 — Industries We Serve (drop="l", --dx: 158).
  Proposed domain categories where RustyRobo's product, software, AI and cloud services apply.
*/
function IndustryIcon({ type }) {
  const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' }
  const a = { ...s, className: 'ic-a' }
  const dash = { strokeDasharray: '2.4 3.2' }
  switch (type) {
    case 'healthcare':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="7" y="7" width="34" height="34" rx="4" {...s} />
          <path d="M24 16v16M16 24h16" {...a} className="ic-a an-pulse" />
        </svg>
      )
    case 'fintech':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M8 18h32M12 18V36M20 18V36M28 18V36M36 18V36M6 39h36" {...s} />
          <path d="M6 18 24 8l18 10" {...a} className="ic-a an-bob" />
        </svg>
      )
    case 'education':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M6 18 24 10l18 8-18 8-18-8Z" {...s} />
          <path d="M13 22v11c0 3 5 6 11 6s11-3 11-6V22" {...s} />
          <path d="M40 20v12" {...a} className="ic-a an-bob" />
        </svg>
      )
    case 'ecommerce':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M10 14h28l-3 22H13L10 14Z" {...s} />
          <path d="M17 14v-3a7 7 0 0 1 14 0v3" {...a} className="ic-a an-bob" />
          <circle cx="19" cy="24" r="1.5" fill="currentColor" /><circle cx="29" cy="24" r="1.5" fill="currentColor" />
        </svg>
      )
    case 'saas':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="8" y="8" width="14" height="14" rx="2" {...s} />
          <rect x="26" y="8" width="14" height="14" rx="2" {...s} />
          <rect x="8" y="26" width="14" height="14" rx="2" {...s} />
          <rect x="26" y="26" width="14" height="14" rx="2" {...a} className="ic-a an-pulse" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M8 39V20l16-12 16 12v19H8Z" {...s} />
          <path d="M19 39V27h10v12" {...a} />
          <path d="M14 21h20" {...s} {...dash} />
        </svg>
      )
  }
}

export default function IndustriesSection() {
  return (
    <section id="industries" className="sec sec-industries drop-l" data-section="industries" aria-labelledby="industries-title">
      <SectionGrid rows={[160, 336, 586, 836]} lines={[215, 603.7, 992.3]} />
      <Lane id="industries" drop="l" index="04" label="Industries" />

      <HeadingPanel id="industries-title" text="INDUSTRIES" className="bc-panel" />
      <Reveal className="bc-intro" delay={0.1}>
        <h3 className="bc-intro-t"><span className="bullet" aria-hidden="true" />Technology for every kind of business.</h3>
        <p>Domain areas where our design, software, AI and cloud capabilities apply — tailored around each organization’s workflows and compliance context.</p>
      </Reveal>

      <ol className="bc-problems">
        {INDUSTRIES.map((ind, i) => (
          <motion.li
            key={ind.title}
            className="bc-problem"
            data-port={i < 3 ? 'industries' : undefined}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 + Math.floor(i / 3) * 0.12 }}
          >
            <span className="bc-p-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="bc-p-icon"><IndustryIcon type={ind.icon} /></span>
            <h4 className="bc-p-title">{ind.title}</h4>
            <p className="bc-p-line">{ind.line}</p>
            <span className="bc-p-bar" aria-hidden="true" />
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
