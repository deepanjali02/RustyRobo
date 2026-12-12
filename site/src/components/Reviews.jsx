import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SectionGrid, SectionTitle, Lane, HeadingPanel, ease } from './ui.jsx'
import { Chevron } from './icons.jsx'

/*
  Section 09 — Client Testimonials (drop="l", --dx: 158).
  Clearly marked editable placeholders — no fabricated client names, companies or quotes.
*/
const QUOTE_SLOTS = [
  {
    slot: 'Verified Testimonial Placeholder 01',
    q: '“[Replace with an approved client quote describing how RustyRobo partnered from discovery and design through production launch.]”',
    name: '[Client Name]',
    role: '[Role · Company Name]',
    badge: '01',
  },
  {
    slot: 'Verified Testimonial Placeholder 02',
    q: '“[Replace with an approved client quote highlighting software delivery, AI integration or cloud reliability outcomes.]”',
    name: '[Client Name]',
    role: '[Role · Company Name]',
    badge: '02',
  },
  {
    slot: 'Verified Testimonial Placeholder 03',
    q: '“[Replace with an approved client quote sharing feedback on collaboration, communication and product quality.]”',
    name: '[Client Name]',
    role: '[Role · Company Name]',
    badge: '03',
  },
  {
    slot: 'Verified Testimonial Placeholder 04',
    q: '“[Replace with an approved client quote from a branding, digital marketing or IT consulting engagement.]”',
    name: '[Client Name]',
    role: '[Role · Company Name]',
    badge: '04',
  },
]

function Quote({ item }) {
  return (
    <figure className="rv-card" data-port="reviews">
      <div className="rv-head">
        <svg className="rv-mark" viewBox="0 0 40 30" aria-hidden="true">
          <path d="M0 30V17Q0 4 13 0l2 5Q7 8 7 15h7v15Zm22 0V17Q22 4 35 0l2 5q-8 3-8 10h7v15Z" fill="currentColor" />
        </svg>
        <span className="pf-tag rv-slot-tag">{item.slot}</span>
      </div>
      <blockquote><p>{item.q}</p></blockquote>
      <figcaption>
        <span className="rv-avatar" aria-hidden="true">{item.badge}</span>
        <span className="rv-who">
          <span className="rv-name">{item.name}</span>
          <span className="rv-role">{item.role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

export default function Reviews() {
  const [page, setPage] = useState(0)
  const pages = Math.ceil(QUOTE_SLOTS.length / 2)
  const shown = QUOTE_SLOTS.slice(page * 2, page * 2 + 2)
  return (
    <section id="testimonials" className="sec sec-reviews drop-l" data-section="reviews" aria-labelledby="reviews-title">
      <SectionGrid rows={[160, 336, 716]} lines={[215, 798]} />
      <Lane id="reviews" drop="l" index="08" label="Testimonials" />

      <SectionTitle className="rv-t" title="What our clients say about working with us." sub="Editable slots for verified client reviews" />
      <HeadingPanel id="reviews-title" text="TESTIMONIALS" className="rv-panel" />

      <div className="rv-slots" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            className="rv-page"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease }}
          >
            {shown.map((item) => <Quote key={item.slot} item={item} />)}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="rv-nav">
        <span className="rv-count">{String(page + 1).padStart(2, '0')} / {String(pages).padStart(2, '0')}</span>
        <button type="button" aria-label="Previous testimonials" onClick={() => setPage((p) => (p - 1 + pages) % pages)}><Chevron dir="left" /></button>
        <button type="button" aria-label="Next testimonials" onClick={() => setPage((p) => (p + 1) % pages)}><Chevron dir="right" /></button>
      </div>
    </section>
  )
}
