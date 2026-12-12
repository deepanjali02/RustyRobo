import { useEffect, useState } from 'react'
import { Cross } from './icons.jsx'
import { Brackets } from './ui.jsx'
import { SERVICE_CATEGORIES } from '../lib/site.js'

/*
  Dialog modal built strictly with RustyRobo's existing design system tokens
  (--panel, --line, --ink, --accent, .btn, .brk) for service details, placeholder previews,
  and project/call inquiries without relying on fabricated email addresses.
*/
export function ModalShell({ open, onClose, title, badge, children }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="rr-modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="rr-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rr-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <Brackets />
        <div className="rr-modal-head">
          <div className="rr-modal-meta">
            {badge && <span className="rr-modal-badge">{badge}</span>}
            <h3 id="rr-modal-title" className="rr-modal-title">{title}</h3>
          </div>
          <button type="button" className="rr-modal-close" onClick={onClose} aria-label="Close dialog">
            <Cross />
          </button>
        </div>
        <div className="rr-modal-body">{children}</div>
      </div>
    </div>
  )
}

export function ContactModal({ open, mode = 'project', initialService = '', onClose }) {
  const [kind, setKind] = useState(mode)
  const [selected, setSelected] = useState(() => (initialService ? [initialService] : []))
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [brief, setBrief] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (open) {
      setKind(mode)
      setSubmitted(false)
      if (initialService) setSelected([initialService])
    }
  }, [open, mode, initialService])

  const toggleService = (title) => {
    setSelected((prev) => (prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      badge={kind === 'call' ? 'Schedule a Call' : 'Start a Project'}
      title={kind === 'call' ? 'Schedule a discovery conversation' : 'Tell us about what you are building'}
    >
      {submitted ? (
        <div className="rr-inquiry-done">
          <p className="rr-inquiry-confirm">
            Thank you{name ? `, ${name}` : ''}. Your {kind === 'call' ? 'call request' : 'project inquiry'} has been captured in this preview interface.
          </p>
          <p className="rr-modal-note">
            Connect this form handler to RustyRobo’s official contact endpoint or CRM when deploying to production.
          </p>
          <button type="button" className="btn rr-modal-btn" onClick={onClose}>
            <span className="btn-label">Done</span>
          </button>
        </div>
      ) : (
        <form className="rr-inquiry-form" onSubmit={handleSubmit}>
          <div className="rr-mode-tabs" role="tablist" aria-label="Inquiry type">
            <button
              type="button"
              role="tab"
              aria-selected={kind === 'project'}
              className={`rr-mode-tab ${kind === 'project' ? 'is-active' : ''}`}
              onClick={() => setKind('project')}
            >
              Start a Project
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={kind === 'call'}
              className={`rr-mode-tab ${kind === 'call' ? 'is-active' : ''}`}
              onClick={() => setKind('call')}
            >
              Schedule a Call
            </button>
          </div>

          <fieldset className="rr-fieldset">
            <legend>Service areas of interest</legend>
            <div className="rr-chip-group">
              {SERVICE_CATEGORIES.map((cat) => {
                const active = selected.includes(cat.title)
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`rr-chip ${active ? 'is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => toggleService(cat.title)}
                  >
                    {cat.title}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className="rr-form-grid">
            <label className="rr-field">
              <span>Your name</span>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
            </label>
            <label className="rr-field">
              <span>Work email</span>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" />
            </label>
          </div>

          <label className="rr-field">
            <span>Company or organization (optional)</span>
            <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company name" />
          </label>

          <label className="rr-field">
            <span>{kind === 'call' ? 'Topics for our call' : 'Project summary'}</span>
            <textarea
              rows={3}
              required
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder={kind === 'call' ? 'Share your goals, timeline or questions for the team.' : 'Describe what you want to design, build or modernize.'}
            />
          </label>

          <div className="rr-modal-actions">
            <button type="submit" className="btn rr-modal-btn">
              <span className="btn-label">{kind === 'call' ? 'Request Call' : 'Send Project Brief'}</span>
            </button>
            <button type="button" className="btn btn-ghost rr-modal-btn" onClick={onClose}>
              <span className="btn-label">Cancel</span>
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  )
}
