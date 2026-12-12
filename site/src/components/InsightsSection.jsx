import { motion } from 'framer-motion'
import { SectionGrid, Reveal, Lane, HeadingPanel, ease } from './ui.jsx'
import { INSIGHTS_SAMPLE } from '../lib/site.js'

/*
  Section 11 — Insights (drop="l", --dx: 158).
  Sample article structure covering Technology, AI, Product Design, Software Development,
  Digital Transformation and Business & Innovation. Clearly marked as sample content.
*/
export default function InsightsSection({ onSelectArticle }) {
  return (
    <section id="insights" className="sec sec-insights drop-l" data-section="insights" aria-labelledby="insights-title">
      <SectionGrid rows={[160, 336, 616, 896]} lines={[215, 603.7, 992.3]} />
      <Lane id="insights" drop="l" index="10" label="Insights" />

      <HeadingPanel id="insights-title" text="INSIGHTS" className="bc-panel" />
      <Reveal className="bc-intro" delay={0.1}>
        <h3 className="bc-intro-t"><span className="bullet" aria-hidden="true" />Ideas, technology and perspectives.</h3>
        <p>Editorial slots covering AI, product design, software architecture and digital transformation. Entries below are sample outlines ready for published articles.</p>
      </Reveal>

      <ol className="bc-problems in-articles">
        {INSIGHTS_SAMPLE.map((art, i) => (
          <motion.li
            key={art.title}
            className="bc-problem art-card"
            data-port={i < 3 ? 'insights' : undefined}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 + Math.floor(i / 3) * 0.12 }}
          >
            <div className="art-meta">
              <span className="pf-tag art-cat">{art.category}</span>
              <span className="art-status">{art.status}</span>
            </div>
            <h4 className="art-title">{art.title}</h4>
            <p className="art-excerpt">{art.excerpt}</p>
            <button type="button" className="sv-link art-link" onClick={() => onSelectArticle?.(art)}>
              Read sample outline <span aria-hidden="true">→</span>
            </button>
            <span className="bc-p-bar" aria-hidden="true" />
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
