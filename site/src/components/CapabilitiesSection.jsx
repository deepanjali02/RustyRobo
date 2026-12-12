import { motion } from 'framer-motion'
import Display from './Display.jsx'
import { SectionGrid, Reveal, Lane, ease } from './ui.jsx'
import { CAPABILITIES } from '../lib/site.js'

/*
  Section 03 — Our Capabilities (drop="l", --dx: 158).
  Presents the 10 individual services using the chamfered mini-screen card system from Incubations.jsx.
*/
const CAT_COUNTS = ['Product Design', 'Engineering', 'AI & Data', 'Cloud', 'Growth'].map((c) => [
  c,
  CAPABILITIES.filter((item) => item.cat === c).length,
])

function Mark({ type }) {
  const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' }
  const a = { ...s, className: 'ic-a' }
  const faint = { ...s, opacity: 0.35 }
  const fillBg = { fill: 'var(--pf-bg)' }
  switch (type) {
    case 'scan':
      return (
        <svg viewBox="0 0 120 80">
          <path d="M30 40h60M60 10v60" {...faint} />
          <circle cx="60" cy="40" r="30" {...s} /><circle cx="60" cy="40" r="20" {...s} strokeDasharray="2 3" /><circle cx="60" cy="40" r="10" {...s} />
          <g className="an-sweep"><path d="M60 40 84.3 22.4A30 30 0 0 1 90 40Z" className="ic-af" opacity="0.16" /><path d="M60 40 84.3 22.4" {...a} /></g>
          <circle cx="77" cy="31" r="2.4" className="ic-af an-ping" /><circle cx="47" cy="53" r="1.8" fill="currentColor" className="an-ping" style={{ '--i': 2 }} />
        </svg>
      )
    case 'position':
      return (
        <svg viewBox="0 0 120 80">
          <path d="M60 20.4A22 22 0 0 1 60 59.6 22 22 0 0 1 60 20.4Z" className="ic-af an-lensfill" opacity="0.18" />
          <circle cx="50" cy="40" r="22" {...s} className="an-slide-r" /><circle cx="70" cy="40" r="22" {...s} className="an-slide-l" />
          <path d="M60 10v6M60 64v6" {...faint} /><circle cx="60" cy="40" r="2.8" className="ic-af an-pulse" />
        </svg>
      )
    case 'ui':
      return (
        <svg viewBox="0 0 120 80">
          <rect x="14" y="10" width="92" height="60" rx="3" {...s} /><path d="M14 19h92" {...s} />
          {[19, 23, 27].map((x) => <circle key={x} cx={x} cy="14.5" r="1.1" fill="currentColor" />)}
          <g className="an-build" style={{ '--i': 0 }}><rect x="20" y="25" width="18" height="39" rx="1.5" {...s} /><path d="M24 31h10M24 37h7M24 43h9" {...faint} /></g>
          <g className="an-build" style={{ '--i': 1 }}><rect x="44" y="25" width="56" height="20" rx="1.5" {...s} /><path d="M50 31h26" {...s} /></g>
          <rect x="50" y="36" width="16" height="5" rx="2.5" className="ic-af an-pulse" />
          <rect x="44" y="50" width="26" height="14" rx="1.5" {...s} className="an-build" style={{ '--i': 2 }} /><rect x="74" y="50" width="26" height="14" rx="1.5" {...s} className="an-build" style={{ '--i': 3 }} />
        </svg>
      )
    case 'web':
      return (
        <svg viewBox="0 0 120 80">
          <rect x="14" y="12" width="92" height="56" rx="3" {...s} />
          <path d="M14 22h92" {...s} />
          <path d="M44 36l-10 9 10 9M76 36l10 9-10 9" {...s} className="an-slide-r" />
          <path d="M64 33l-8 24" {...a} className="ic-a an-pulse" />
        </svg>
      )
    case 'tap':
      return (
        <svg viewBox="0 0 120 80">
          <rect x="42" y="6" width="36" height="68" rx="6" {...s} /><path d="M55 11h10" {...s} />
          <rect x="49" y="30" width="22" height="11" rx="5.5" {...s} />
          <circle cx="65.5" cy="35.5" r="8.5" {...a} opacity="0.4" className="ic-a an-ripple" /><circle cx="65.5" cy="35.5" r="13.5" {...a} opacity="0.18" className="ic-a an-ripple" style={{ '--i': 1 }} />
          <circle cx="65.5" cy="35.5" r="3.6" className="ic-af an-knob" />
          <path d="M50 52h20M50 58h13" {...faint} />
        </svg>
      )
    case 'ai':
      return (
        <svg viewBox="0 0 120 80">
          <circle cx="60" cy="40" r="24" {...s} strokeDasharray="3 3" className="an-sweep" />
          <circle cx="60" cy="40" r="12" {...s} />
          <circle cx="60" cy="40" r="4.5" className="ic-af an-pulse" />
          {[[32, 22], [88, 22], [32, 58], [88, 58]].map(([x, y], i) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="3" {...s} className="an-ping" style={{ '--i': i }} />
          ))}
          <path d="M35 24l15 10M85 24L70 34M35 56l15-10M85 56L70 46" {...faint} />
        </svg>
      )
    case 'tokens':
      return (
        <svg viewBox="0 0 120 80">
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={`c${i}`} cx={25 + i * 14} cy="20" r="4.2" fill="currentColor" opacity={0.15 + i * 0.17} className="an-wave" style={{ '--i': i }} />)}
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={`a${i}`} x={21 + i * 14} y="36" width="8" height="8" rx="2" className="ic-af an-wave" opacity={0.18 + i * 0.164} style={{ '--i': i + 1 }} />)}
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={`o${i}`} x={21 + i * 14} y="56" width="8" height="8" rx={i % 2 ? 4 : 1} {...s} className="an-wave" style={{ '--i': i + 2 }} />)}
        </svg>
      )
    case 'cloud':
      return (
        <svg viewBox="0 0 120 80">
          <path d="M34 52h52a12 12 0 0 0 2.5-23.7A17 17 0 0 0 54 24a13 13 0 0 0-20 28Z" {...s} />
          <path d="M40 62h40" {...faint} />
          <circle cx="60" cy="40" r="4" className="ic-af an-pulse" />
          <rect x="44" y="57" width="32" height="10" rx="2" {...s} {...fillBg} className="an-build" style={{ '--i': 1 }} />
        </svg>
      )
    case 'launch':
      return (
        <svg viewBox="0 0 120 80">
          <path d="M16 66h90M16 66V12" {...s} opacity="0.55" /><path d="M16 48h90M16 30h90" {...faint} strokeDasharray="2 3" />
          <path d="M18 62c22-2 34-10 44-20s24-24 40-28" {...s} className="an-draw" />
          <path d="M62 66V42" {...a} strokeDasharray="2 2.5" /><circle cx="62" cy="42" r="3.2" className="ic-af an-ping" />
          <circle cx="102" cy="14" r="2.4" fill="currentColor" className="an-tip" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 120 80" className="pf-svg">
          <path d="M12 42h96" {...s} opacity="0.5" /><path d="M12 42h45" {...a} className="ic-a an-fill" />
          {[12, 42, 72, 102].map((x, i) => <g key={x}><path d={`M${x} 38v8`} {...s} /><text x={x} y="60" textAnchor="middle" className="pf-svg-t">0{i + 1}</text></g>)}
          <path d="M27 36.5 32.5 42 27 47.5 21.5 42Z" fill="currentColor" />
          <path d="M57 35.5 63.5 42 57 48.5 50.5 42Z" className="ic-af an-pulse" />
          <path d="M87 36.5 92.5 42 87 47.5 81.5 42Z" {...s} />
        </svg>
      )
  }
}

export default function CapabilitiesSection({ onOpenInquiry }) {
  return (
    <section className="sec sec-capabilities drop-l" id="capabilities" data-section="capabilities" aria-labelledby="capabilities-title">
      <SectionGrid rows={[160, 360, 720, 1080]} lines={[215, 448.2, 681.4, 914.6, 1147.8]} />
      <Lane id="capabilities" drop="l" index="02" label="Capabilities" />

      <Reveal className="panel pf-panel">
        <h2 id="capabilities-title"><span className="bullet" aria-hidden="true" />Everything you need to build and grow.</h2>
        <p>Ten integrated IT and creative capabilities — engage a focused single discipline or connect them into a unified delivery team.</p>
      </Reveal>

      <Reveal className="pf-count" delay={0.1}>
        <span className="pf-count-label">Core capabilities</span>
        <Display text="10" className="pf-count-num" title="10" track={10} />
        <ul className="pf-split cap-split" aria-label="Capabilities by discipline">
          {CAT_COUNTS.map(([k, n]) => (
            <li key={k}><span>{k}</span><span className="pf-split-bar" style={{ '--n': n }} /><span>{String(n).padStart(2, '0')}</span></li>
          ))}
        </ul>
      </Reveal>

      <ul className="pf-grid cap-grid">
        {CAPABILITIES.map((p, i) => (
          <motion.li
            key={p.name}
            className="pf-card cap-card"
            data-port={i < 5 ? 'capabilities' : undefined}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.8, ease, delay: (i % 5) * 0.06 }}
          >
            <div className="pf-in">
              <span className="pf-index">{String(i + 1).padStart(2, '0')}</span>
              <span className="pf-tag">{p.tag}</span>
              <span className="pf-tile" aria-hidden="true"><Mark type={p.mark} /></span>
              <h3 className="pf-name">{p.name}</h3>
              <p className="pf-line">{p.line}</p>
            </div>
          </motion.li>
        ))}
      </ul>

      <div className="pf-more cap-more">
        <button type="button" className="pf-more-link" onClick={() => onOpenInquiry?.('project')}>
          Discuss your capability scope →
        </button>
      </div>
    </section>
  )
}
