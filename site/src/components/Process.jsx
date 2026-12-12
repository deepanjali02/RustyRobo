import { motion } from 'framer-motion'
import { SectionGrid, Reveal, SectionTitle, Lane, HeadingPanel, ease } from './ui.jsx'
import { IsoIcon, PHASES } from './IsoIcon.jsx'

/*
  Section 07 — Our Process (drop="l", --dx: 158).
  Five-stage delivery lifecycle connected by the glass pipe & robot interaction.
*/
const STEPS = [
  { name: 'Discover', when: 'Stage 01', icon: PHASES.validate, scene: 'validate', text: 'Understand the business, objectives, users and requirements.' },
  { name: 'Strategize', when: 'Stage 02', icon: PHASES.position, scene: 'position', text: 'Define the solution, scope, priorities and technology direction.' },
  { name: 'Design', when: 'Stage 03', icon: PHASES.design, scene: 'design', text: 'Create the experience, interface and product design.' },
  { name: 'Develop', when: 'Stage 04', icon: PHASES.develop, scene: 'develop', text: 'Build, test and refine the solution.' },
  { name: 'Launch & Support', when: 'Stage 05', icon: PHASES.launch, scene: 'launch', text: 'Deploy the solution and provide ongoing improvements and support where agreed.' },
]

export default function Process() {
  return (
    <section id="process" className="sec sec-process drop-l" data-section="process" aria-labelledby="process-title">
      <SectionGrid rows={[160, 336, 676]} lines={[215, 448.2, 681.4, 914.6, 1147.8]} />
      <Lane id="process" drop="l" index="06" label="Our process" />

      <HeadingPanel id="process-title" text="OUR PROCESS" className="pr-panel" />
      <SectionTitle className="pr-t" title={<>From the first idea<br />to the final product.</>} sub="Five clear stages" />
      <Reveal className="pr-copy" delay={0.1}>
        <p>Every engagement follows a structured five-stage lifecycle so strategy, design and engineering stay aligned. Guide the robot along the pipe to highlight each stage.</p>
      </Reveal>

      <ol className="pr-steps pr-steps-5">
        {STEPS.map((s, i) => (
          <motion.li
            key={s.name}
            className="pr-step"
            data-port="process"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.8, ease, delay: i * 0.07 }}
          >
            <span className="pr-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="pr-when">{s.when}</span>
            <span className="pr-icon"><IsoIcon boxes={s.icon} scene={s.scene} label="" /></span>
            <h3 className="pr-name">{s.name}</h3>
            <p className="pr-text">{s.text}</p>
            <span className="pr-bar" aria-hidden="true" />
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
