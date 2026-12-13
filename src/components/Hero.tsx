import { Download, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useMessages } from '../i18n'
import { site } from '../site'
import { btn, Container, ExtLink, GitHubIcon, LinkedInIcon } from './ui'

type Agent = 'support' | 'quote'

function AgentTrace() {
  const { m } = useMessages()
  const [agent, setAgent] = useState<Agent>('support')
  const [shown, setShown] = useState(0)
  const [run, setRun] = useState(0)
  const steps = m.trace[agent]
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(steps.length)
      return
    }
    setShown(0)
    let i = 0
    const tick = () => {
      i += 1
      setShown(i)
      if (i < steps.length) timer.current = window.setTimeout(tick, 520)
    }
    timer.current = window.setTimeout(tick, run === 0 ? 1000 : 250)
    return () => window.clearTimeout(timer.current)
  }, [agent, run, steps.length])

  const tabRefs = useRef<Partial<Record<Agent, HTMLButtonElement | null>>>({})
  const [ind, setInd] = useState({ x: 0, w: 0 })
  useEffect(() => {
    const measure = () => {
      const el = tabRefs.current[agent]
      if (el) setInd({ x: el.offsetLeft, w: el.offsetWidth })
    }
    // Measure on the next frame so the first render does not force a synchronous layout
    const raf = requestAnimationFrame(measure)
    void document.fonts?.ready.then(measure)
    return () => cancelAnimationFrame(raf)
  }, [agent, m])

  const tabs: Agent[] = ['support', 'quote']

  return (
    <figure className="rounded-2xl border border-line-strong bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 sm:px-5">
        <div role="tablist" aria-label={m.trace.title} className="relative flex gap-1 rounded-[9px] bg-raised p-1">
          <span
            aria-hidden="true"
            className="absolute bottom-1 left-0 top-1 rounded-md bg-surface shadow-[0_1px_0_var(--line-strong)] transition-[transform,width] duration-300 ease-out"
            style={{ transform: `translateX(${ind.x}px)`, width: ind.w }}
          />
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              type="button"
              id={`tab-${t}`}
              ref={(el) => {
                tabRefs.current[t] = el
              }}
              aria-selected={agent === t}
              aria-controls="trace-panel"
              onClick={() => setAgent(t)}
              className={`relative h-8 rounded-md px-3 text-[13px] transition-colors duration-200 ${
                agent === t ? 'text-fg' : 'text-fg-2 hover:text-fg'
              }`}
            >
              {m.trace.tabs[t]}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="group inline-flex h-8 items-center gap-2 rounded-md px-2 text-[13px] text-fg-2 transition-colors duration-150 hover:bg-raised hover:text-fg"
        >
          <RotateCcw size={14} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-300 ease-out group-hover:-rotate-90" />
          {m.trace.replay}
        </button>
      </div>

      <div id="trace-panel" role="tabpanel" aria-labelledby={`tab-${agent}`}>
      <ol className="relative px-4 py-4 sm:px-5">
        {steps.map((s, i) => {
          const last = i === steps.length - 1
          const visible = i < shown
          return (
            <li
              key={`${agent}-${run}-${i}`}
              className={`relative grid grid-cols-[88px_1fr] gap-x-4 pb-3 last:pb-0 sm:grid-cols-[104px_1fr] ${
                visible ? 'step-in' : 'invisible'
              }`}
            >
              <span className="flex items-start gap-2 pt-[3px] font-mono text-[12px] leading-5 text-muted">
                <span
                  aria-hidden="true"
                  className={`mt-[6px] size-[7px] shrink-0 rounded-[2px] ${last ? 'bg-accent' : 'bg-line-strong'}`}
                />
                {s.node}
              </span>
              <span className="min-w-0">
                <span className={`block break-words text-[14px] leading-[22px] text-fg ${i === 0 ? 'font-mono text-[13px]' : ''}`}>
                  {s.text}
                </span>
                {'note' in s && s.note ? <span className="block text-[12px] leading-[18px] text-muted">{s.note}</span> : null}
              </span>
            </li>
          )
        })}
      </ol>
      </div>
      <figcaption className="border-t border-line px-4 py-3 text-[12px] leading-4 text-muted sm:px-5">{m.trace.caption}</figcaption>
    </figure>
  )
}

export default function Hero() {
  const { m, lang } = useMessages()
  return (
    <section id="home" aria-labelledby="home-title" className="hero-tint pb-16 pt-24 md:pb-20 md:pt-28">
      <Container>
        <h1 id="home-title">
          <span className="display hero-line mask text-[clamp(52px,10.4vw,152px)] text-fg">
            <span>Mohamed Amir</span>
          </span>{' '}
          <span className="flex flex-wrap items-end gap-x-8 gap-y-3">
            <span className="display hero-line mask text-[clamp(52px,10.4vw,152px)] text-fg [--d:90ms]">
              <span>Ammar</span>
            </span>
            <span className="rise mb-[0.5em] block font-mono text-[12px] leading-5 text-fg-2 [--d:320ms] md:text-[13px]">
              <span className="sr-only">, </span>
              <span className="block text-fg">{m.hero.role}</span>
              <span className="sr-only">, </span>
              <span className="block text-muted">{m.hero.location}</span>
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="rise text-[clamp(21px,2.1vw,26px)] leading-[1.22] font-[450] text-fg [--d:380ms]">{m.hero.headline}</p>
            <p className="rise mt-4 max-w-[36rem] text-[16px] leading-[1.65] text-fg-2 [--d:440ms]">{m.hero.intro}</p>
            <div className="rise mt-6 flex flex-wrap gap-3 [--d:500ms]">
              <a href="#contact" className={`${btn.base} ${btn.primary}`}>
                {m.hero.contact}
              </a>
              <a href={lang === 'fr' ? site.cv.fr : site.cv.en} download className={`${btn.base} ${btn.secondary}`}>
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                {m.hero.cv}
              </a>
            </div>
            <ul className="rise mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[14px] [--d:560ms]">
              <li>
                <ExtLink href={site.github} className="inline-flex min-h-10 items-center gap-2 text-fg-2 transition-colors duration-150 hover:text-fg">
                  <GitHubIcon />
                  <span className="link-line">GitHub</span>
                </ExtLink>
              </li>
              <li>
                <ExtLink href={site.linkedin} className="inline-flex min-h-10 items-center gap-2 text-fg-2 transition-colors duration-150 hover:text-fg">
                  <LinkedInIcon />
                  <span className="link-line">LinkedIn</span>
                </ExtLink>
              </li>
            </ul>
          </div>
          <div className="rise lg:col-span-7 [--d:520ms]">
            <AgentTrace />
          </div>
        </div>
      </Container>
    </section>
  )
}
