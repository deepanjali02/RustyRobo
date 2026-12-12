import { motion } from 'framer-motion'
import { SectionGrid, Reveal, SectionTitle, Lane, HeadingPanel, ease } from './ui.jsx'

/*
  Section 10 — About RustyRobo (drop="r", --dx: 0).
  Introduces RustyRobo as a full-service IT company founded by three partners.
  Partner cards use editable placeholders until verified names and photos are supplied.
*/
const PARTNERS_SLOTS = [
  {
    slot: 'Partner 01 · Placeholder',
    name: '[Co-Founder & Partner]',
    role: 'Product & Design Direction',
    bio: 'Leads user research, product design and brand craft — ensuring every digital solution is intuitive, clear and grounded in real user needs.',
  },
  {
    slot: 'Partner 02 · Placeholder',
    name: '[Co-Founder & Partner]',
    role: 'Technology & Engineering',
    bio: 'Leads software architecture, web, mobile, AI and cloud delivery — turning product concepts into resilient, maintainable systems.',
  },
  {
    slot: 'Partner 03 · Placeholder',
    name: '[Co-Founder & Partner]',
    role: 'Strategy & Client Growth',
    bio: 'Leads IT consulting, digital strategy and partner collaboration — aligning technology investments directly with business goals.',
  },
]

function Portrait({ label }) {
  return (
    <div className="tm-photo" role="img" aria-label={`Portrait placeholder for ${label}`}>
      <svg className="tm-ph" viewBox="0 0 120 150" aria-hidden="true">
        <path className="tm-ph-body" d="M8 150c2-26 18.5-41.5 39-46V86h26v18c20.5 4.5 37 20 39 46Z" />
        <circle className="tm-ph-head" cx="60" cy="63" r="25.5" />
      </svg>
      <span className="tm-ph-cap">{label}</span>
      <span className="br br-tl" /><span className="br br-tr" /><span className="br br-bl" /><span className="br br-br" />
    </div>
  )
}

export default function Team() {
  return (
    <section id="about" className="sec sec-team" data-section="team" aria-labelledby="about-title">
      <SectionGrid rows={[160, 336, 836]} lines={[445.7, 834.3, 1223]} />
      <Lane id="about" drop="r" index="09" label="About us" />

      <HeadingPanel id="about-title" text="ABOUT RUSTYROBO" className="tm-panel" />
      <SectionTitle className="tm-t" title={<>The people<br />behind the<br />technology.</>} sub="Founded by three partners" />
      <Reveal className="tm-copy" delay={0.1}>
        <p>
          Founded by three partners to unite product design and software engineering. We work as a
          long-term technology partner — building thoughtful, scalable digital solutions.
        </p>
      </Reveal>

      <ul className="tm-grid">
        {PARTNERS_SLOTS.map((p, i) => (
          <motion.li
            key={p.slot}
            className="tm-card"
            data-port="team"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.8, ease, delay: i * 0.08 }}
          >
            <Portrait label={p.slot} />
            <h3 className="tm-name">{p.name}</h3>
            <p className="tm-role">{p.role}</p>
            <p className="tm-bio">{p.bio}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
