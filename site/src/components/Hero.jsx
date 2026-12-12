import { useState } from 'react'
import { motion } from 'framer-motion'
import Display from './Display.jsx'
import HeroRobot from './HeroRobot.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { LogoMark } from './icons.jsx'
import { SERVICE_CATEGORIES } from '../lib/site.js'

/*
  Hero — flat grey/dark studio, hairline grid, angular display type, mono copy, with the
  RustyRobo pod standing in it. Layers, back to front:
    1. grid     — the page's column lines
    2. headline — "WE TURN IDEAS INTO PRODUCTS." display marquee framed by accent corner squares
    3. pod      — the capsule render with its contact shadow
    4. robot    — live WebGL (HeroRobot), camera matched to the render camera
    5. glass    — the pod's front glass alone (reflections) with alpha
    6. copy     — nav, tag, intro, CTA
  The S-pipe starts right under the pod ([data-pipe="hatch"] at the pod's x).
*/
const NAV = [
  ['Home', 'top'],
  ['Services', 'services'],
  ['Industries', 'industries'],
  ['Our Work', 'work'],
  ['About Us', 'about'],
  ['Insights', 'insights'],
  ['Let’s Talk', 'contact'],
]
const ease = [0.16, 1, 0.3, 1]

function Button({ children, className = '', ...p }) {
  return (
    <a className={`btn ${className}`} {...p}>
      <span className="btn-label">{children}</span>
    </a>
  )
}

function GridLines() {
  return (
    <div className="grid-lines" aria-hidden="true">
      {['v0', 'v1', 'v2', 'v3', 'v4'].map((k, i) => (
        <motion.span key={k} className={`gl gl-v ${k}`} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.2, ease, delay: 0.05 * i }} />
      ))}
      {['h1', 'h2', 'h3'].map((k, i) => (
        <motion.span key={k} className={`gl gl-h ${k}`} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, ease, delay: 0.25 + 0.1 * i }} />
      ))}
    </div>
  )
}

function Nav({ onOpenInquiry, onSelectService }) {
  const [servicesOpen, setServicesOpen] = useState(false)

  return (
    <header className="nav">
      <svg className="nav-frame" viewBox="0 0 1440 76" preserveAspectRatio="none" aria-hidden="true">
        <path className="nav-fill" d="M0 0 H1440 V54 L1417 74 H23 L0 54 Z" />
        <path className="nav-stroke" d="M0 54 L23 74 H1417 L1440 54" fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="nav-div nd1" aria-hidden="true" />
      <span className="nav-div nd2" aria-hidden="true" />
      <a className="logo" href="#top" aria-label="RustyRobo home">
        <LogoMark className="logo-mark" />
        <Display text="RustyRobo" className="logo-type" title="RustyRobo" />
      </a>
      <nav className="nav-links" aria-label="Primary">
        {NAV.map(([label, id]) => {
          if (id === 'services') {
            return (
              <div
                key={id}
                className={`nav-dd-wrap ${servicesOpen ? 'is-open' : ''}`}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                onFocus={() => setServicesOpen(true)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false)
                }}
              >
                <a
                  href={`#${id}`}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onKeyDown={(e) => { if (e.key === 'Escape') setServicesOpen(false) }}
                >
                  {label}
                </a>
                {servicesOpen && (
                  <div className="nav-dd" role="menu" aria-label="Service categories">
                    <div className="nav-dd-head">
                      <span>Full-Service Practices</span>
                      <a href="#capabilities" onClick={() => setServicesOpen(false)}>All 10 Capabilities →</a>
                    </div>
                    <ul className="nav-dd-list">
                      {SERVICE_CATEGORIES.map((cat) => (
                        <li key={cat.id} role="none">
                          <a
                            role="menuitem"
                            href={`#${cat.id}`}
                            onClick={(e) => {
                              e.preventDefault()
                              setServicesOpen(false)
                              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
                              onSelectService?.(cat)
                            }}
                          >
                            <span className="nav-dd-num">{cat.num}</span>
                            <span className="nav-dd-title">{cat.title}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )
          }
          return <a key={id} href={`#${id}`}>{label}</a>
        })}
      </nav>
      <button type="button" className="eco" onClick={() => onOpenInquiry?.('call')}>
        <span className="eco-dot" aria-hidden="true" />
        Schedule a call
      </button>
      <ThemeToggle className="nav-theme" />
      <Button className="btn-nav" href="#contact" data-robot-face="star">Let’s talk</Button>
    </header>
  )
}

function Headline() {
  const text = 'WE TURN IDEAS INTO PRODUCTS.'
  return (
    <div className="headline">
      <motion.div className="marquee" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease, delay: 0.2 }} aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div className="marquee-set" key={k}>
              <Display text={text} className="headline-type" />
              <span className="marquee-gap" />
              <Display text={text} className="headline-type" />
              <span className="marquee-gap" />
            </div>
          ))}
        </div>
      </motion.div>
      <span className="sq sq-tl" aria-hidden="true" />
      <span className="sq sq-tr" aria-hidden="true" />
      <span className="sq sq-bl" aria-hidden="true" />
      <span className="sq sq-br" aria-hidden="true" />
      <p className="kicker" aria-hidden="true">
        <span>Your partner in</span>
        <span>Building what’s next.</span>
      </p>
    </div>
  )
}

export default function Hero({ standalone = true, onOpenInquiry, onSelectService }) {
  return (
    <section id="top" className={`hero hero-lab ${standalone ? 'is-static' : ''}`} data-section="hero" data-hero>
      <h1 className="sr-only">RustyRobo — We turn ideas into products</h1>
      <GridLines />
      <Headline />

      <div className="lab-scene">
        {/* pod, live robot and front glass share one frame so they always line up */}
        <div className="lab-frame">
          <img className="lab-pod" src="/hero/lab-pod.webp" alt="" width="2880" height="1920" fetchpriority="high" />
          <HeroRobot />
          <img className="lab-glass" src="/hero/lab-glass.webp" alt="" width="2880" height="1800" />
        </div>
      </div>

      <div className="hero-stage">
        <Nav onOpenInquiry={onOpenInquiry} onSelectService={onSelectService} />
        <motion.div className="intro" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.45 }}>
          <p className="hero-tag"><span className="sq" aria-hidden="true" />RustyRobo — IT &amp; Digital Technology</p>
          <p className="intro-lede">From strategy and design to development and intelligent technology, we help businesses transform ideas into powerful digital solutions.</p>
          <div className="hero-actions">
            {/* data-robot-face: the hero robot's eyes react while these are hovered/focused */}
            <Button href="#services" data-robot-face="down">Explore Our Services</Button>
            <a className="hero-link" href="#contact" data-robot-face="star">Let’s Build Together <span aria-hidden="true">→</span></a>
          </div>
        </motion.div>
      </div>
      {!standalone && <span className="pipe-hatch" data-pipe="hatch" aria-hidden="true" />}
    </section>
  )
}
