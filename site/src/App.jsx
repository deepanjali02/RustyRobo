import { useCallback, useEffect, useState } from 'react'
import Hero from './components/Hero.jsx'
import PipeWorld from './components/PipeWorld.jsx'
import ServicesSection from './components/ServicesSection.jsx'
import CapabilitiesSection from './components/CapabilitiesSection.jsx'
import FeaturedWorkSection from './components/FeaturedWorkSection.jsx'
import IndustriesSection from './components/IndustriesSection.jsx'
import WhyRustyRobo from './components/WhyRustyRobo.jsx'
import Process from './components/Process.jsx'
import TechStackSection from './components/TechStackSection.jsx'
import Reviews from './components/Reviews.jsx'
import Team from './components/Team.jsx'
import InsightsSection from './components/InsightsSection.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import { ContactModal, ModalShell } from './components/Modal.jsx'
import { startScroll, stopScroll } from './lib/scroll.js'

const DESKTOP = '(min-width: 1024px)'

/* the pipe journey runs on desktop; phones/tablets get the standalone hero robot */
function usePipes() {
  const [ok, setOk] = useState(() => typeof window !== 'undefined' && window.matchMedia(DESKTOP).matches)
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP)
    const on = () => setOk(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return ok
}

export default function App() {
  const desktop = usePipes()
  const [failed, setFailed] = useState(false)
  const onFail = useCallback(() => setFailed(true), [])
  const pipes = desktop && !failed

  const [inquiry, setInquiry] = useState({ open: false, mode: 'project', service: '' })
  const [activeService, setActiveService] = useState(null)
  const [activeWork, setActiveWork] = useState(null)
  const [activeArticle, setActiveArticle] = useState(null)
  const [activePolicy, setActivePolicy] = useState(null)

  const openInquiry = useCallback((mode = 'project', service = '') => {
    setActiveService(null)
    setActiveWork(null)
    setActiveArticle(null)
    setActivePolicy(null)
    setInquiry({ open: true, mode, service })
  }, [])

  useEffect(() => {
    startScroll()
    return stopScroll
  }, [])

  return (
    <main className={`page ${pipes ? 'has-pipes' : ''}`}>
      {pipes && <PipeWorld onFail={onFail} />}
      <Hero
        standalone={!pipes}
        onOpenInquiry={openInquiry}
        onSelectService={(cat) => setActiveService(cat)}
      />
      <ServicesSection onSelectService={(cat) => setActiveService(cat)} />
      <CapabilitiesSection onOpenInquiry={openInquiry} />
      <FeaturedWorkSection onSelectWork={(proj) => setActiveWork(proj)} />
      <IndustriesSection />
      <WhyRustyRobo onOpenInquiry={openInquiry} />
      <Process />
      <TechStackSection />
      <Reviews />
      <Team />
      <InsightsSection onSelectArticle={(art) => setActiveArticle(art)} />
      <Faq />
      <Footer
        onOpenInquiry={openInquiry}
        onOpenPolicy={(kind) => setActivePolicy(kind)}
      />

      <ContactModal
        open={inquiry.open}
        mode={inquiry.mode}
        initialService={inquiry.service}
        onClose={() => setInquiry((prev) => ({ ...prev, open: false }))}
      />

      <ModalShell
        open={!!activeService}
        onClose={() => setActiveService(null)}
        badge={activeService ? `Service Practice ${activeService.num}` : ''}
        title={activeService?.title ?? ''}
      >
        {activeService && (
          <div className="rr-detail-stack">
            <p className="rr-detail-lead">{activeService.detail}</p>
            <div className="rr-detail-block">
              <span className="rr-detail-kicker">Included Offerings</span>
              <ul className="rr-detail-list">
                {activeService.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <p className="rr-modal-note">Dedicated service route target: <code>{activeService.route}</code></p>
            <div className="rr-modal-actions">
              <button
                type="button"
                className="btn rr-modal-btn"
                onClick={() => openInquiry('project', activeService.title)}
              >
                <span className="btn-label">Start a {activeService.title} Project</span>
              </button>
              <button type="button" className="btn btn-ghost rr-modal-btn" onClick={() => setActiveService(null)}>
                <span className="btn-label">Close</span>
              </button>
            </div>
          </div>
        )}
      </ModalShell>

      <ModalShell
        open={!!activeWork}
        onClose={() => setActiveWork(null)}
        badge={activeWork?.slot ?? ''}
        title={activeWork?.name ?? ''}
      >
        {activeWork && (
          <div className="rr-detail-stack">
            <p className="rr-detail-lead">{activeWork.description}</p>
            <div className="rr-detail-block">
              <span className="rr-detail-kicker">Services Involved</span>
              <ul className="rr-detail-list">
                {activeWork.services.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <p className="rr-modal-note">{activeWork.scopeNote}</p>
            <div className="rr-modal-actions">
              <button type="button" className="btn rr-modal-btn" onClick={() => openInquiry('project')}>
                <span className="btn-label">Discuss a Similar Build</span>
              </button>
              <button type="button" className="btn btn-ghost rr-modal-btn" onClick={() => setActiveWork(null)}>
                <span className="btn-label">Close</span>
              </button>
            </div>
          </div>
        )}
      </ModalShell>

      <ModalShell
        open={!!activeArticle}
        onClose={() => setActiveArticle(null)}
        badge={activeArticle ? `${activeArticle.category} · ${activeArticle.status}` : ''}
        title={activeArticle?.title ?? ''}
      >
        {activeArticle && (
          <div className="rr-detail-stack">
            <p className="rr-detail-lead">{activeArticle.excerpt}</p>
            <div className="rr-detail-block">
              <span className="rr-detail-kicker">Sample Article Outline</span>
              <ul className="rr-detail-list">
                {activeArticle.outline.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
            <p className="rr-modal-note">This is an editable sample article outline. Replace with your published article content.</p>
            <div className="rr-modal-actions">
              <button type="button" className="btn btn-ghost rr-modal-btn" onClick={() => setActiveArticle(null)}>
                <span className="btn-label">Close</span>
              </button>
            </div>
          </div>
        )}
      </ModalShell>

      <ModalShell
        open={!!activePolicy}
        onClose={() => setActivePolicy(null)}
        badge="Legal Notice Placeholder"
        title={activePolicy === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
      >
        <div className="rr-detail-stack">
          <p className="rr-detail-lead">
            Connect this link to RustyRobo’s official {activePolicy === 'privacy' ? 'Privacy Policy' : 'Terms of Service'} document before production launch.
          </p>
          <div className="rr-modal-actions">
            <button type="button" className="btn btn-ghost rr-modal-btn" onClick={() => setActivePolicy(null)}>
              <span className="btn-label">Close</span>
            </button>
          </div>
        </div>
      </ModalShell>
    </main>
  )
}
