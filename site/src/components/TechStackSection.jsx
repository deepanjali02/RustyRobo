import { motion } from 'framer-motion'
import { SectionGrid, Reveal, Lane, HeadingPanel, ease } from './ui.jsx'
import { TECH_STACK } from '../lib/site.js'

/*
  Section 08 — Technology Stack (drop="r", --dx: 0).
  Consistent hairline grid showcase of technical domains without inventing vendor partnerships or certifications.
*/
export default function TechStackSection() {
  return (
    <section id="tech-stack" className="sec sec-tech" data-section="tech" aria-labelledby="tech-title">
      <SectionGrid rows={[160, 336, 616, 896]} lines={[445.7, 834.3, 1223]} />
      <Lane id="tech" drop="r" index="07" label="Tech stack" />

      <HeadingPanel id="tech-title" text="TECH STACK" className="bc-panel" />
      <Reveal className="bc-intro" delay={0.1}>
        <h3 className="bc-intro-t"><span className="bullet" aria-hidden="true" />Built with the right tools and technologies.</h3>
        <p>Proven, maintainable tools chosen for each project’s requirements and team — without unverified certifications.</p>
      </Reveal>

      <ol className="bc-problems ts-grid">
        {TECH_STACK.map((group, i) => (
          <motion.li
            key={group.domain}
            className="bc-problem ts-card"
            data-port={i < 3 ? 'tech' : undefined}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 + Math.floor(i / 3) * 0.12 }}
          >
            <div className="ts-head">
              <span className="ts-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="pf-tag ts-tag">{group.tag}</span>
            </div>
            <h4 className="ts-title">{group.domain}</h4>
            <p className="ts-note">{group.note}</p>
            <ul className="ts-tools" aria-label={`${group.domain} technologies`}>
              {group.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            <span className="bc-p-bar" aria-hidden="true" />
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
