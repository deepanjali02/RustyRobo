import { motion } from 'framer-motion'
import { SectionGrid, Reveal, Lane, HeadingPanel, Brackets, ease } from './ui.jsx'
import { FEATURED_WORK_PLACEHOLDERS } from '../lib/site.js'

/*
  Section 04 — Featured Work (drop="r", --dx: 0).
  Uses clearly labeled editable case study placeholders (no fabricated client names or metrics).
*/
export default function FeaturedWorkSection({ onSelectWork }) {
  return (
    <section id="work" className="sec sec-work" data-section="work" aria-labelledby="work-title">
      <SectionGrid rows={[160, 336, 736, 1136]} lines={[640, 1223]} />
      <Lane id="work" drop="r" index="03" label="Featured work" />

      <HeadingPanel id="work-title" text="FEATURED WORK" className="bc-panel" />
      <Reveal className="bc-intro" delay={0.1}>
        <h3 className="bc-intro-t"><span className="bullet" aria-hidden="true" />Ideas transformed into digital experiences.</h3>
        <p>Editable case study slots outlining project scope, services involved and visual preview frames for verified launches.</p>
      </Reveal>

      <ul className="fw-grid">
        {FEATURED_WORK_PLACEHOLDERS.map((proj, i) => (
          <motion.li
            key={proj.id}
            className="fw-card"
            data-port={i < 2 ? 'work' : undefined}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.8, ease, delay: (i % 2) * 0.1 }}
          >
            <div className="fw-head">
              <span className="fw-slot">{proj.slot}</span>
              <span className="pf-tag fw-ind">{proj.industry}</span>
            </div>

            <div className="fw-shot" role="img" aria-label={`Placeholder project screenshot frame for ${proj.name}`}>
              <div className="fw-wire" aria-hidden="true">
                <span className="fw-wire-bar" />
                <span className="fw-wire-block" />
                <span className="fw-wire-cols">
                  <i /><i />
                </span>
              </div>
              <span className="tm-ph-cap">Project Visual Placeholder</span>
              <Brackets />
            </div>

            <h4 className="fw-name">{proj.name}</h4>
            <p className="fw-desc">{proj.description}</p>

            <div className="fw-foot">
              <ul className="fw-tags" aria-label="Services involved">
                {proj.services.map((svc) => <li key={svc}>{svc}</li>)}
              </ul>
              <button type="button" className="sv-link" onClick={() => onSelectWork?.(proj)}>
                Case study slot <span aria-hidden="true">→</span>
              </button>
            </div>
            <span className="bc-p-bar" aria-hidden="true" />
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
