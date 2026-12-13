import { Check, Copy, Download } from 'lucide-react'
import { useState } from 'react'
import { useMessages } from '../i18n'
import { site } from '../site'
import { btn, Container, ExtLink, GitHubIcon, LinkedInIcon, Section, Stack } from './ui'

export function About() {
  const { m } = useMessages()
  const a = m.about
  const facts = [
    [a.facts.based, a.facts.basedValue],
    [a.facts.degree, a.facts.degreeValue],
    [a.facts.languages, a.facts.languagesValue],
  ]
  return (
    <Section id="about" title={a.title}>
      <p className="max-w-[30ch] text-[clamp(26px,3.6vw,46px)] leading-[1.18] font-[430] text-fg sm:max-w-[34ch]">
        {a.statement.split(' ').map((w, i) => (
          <span key={i} className="ink-word">
            {w}{' '}
          </span>
        ))}
      </p>

      <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-10">
        <dl className="grid content-start gap-6 lg:col-span-4">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[12px] leading-4 text-muted">{k}</dt>
              <dd className="mt-1 text-[16px] leading-6 text-fg">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="lg:col-span-8">
          <h3 className="text-[20px] leading-7 font-medium text-fg">{a.approachTitle}</h3>
          <ul className="mt-4 border-t border-line">
            {a.approach.map((p) => (
              <li key={p} className="border-b border-line py-5 text-[17px] leading-7 text-fg-2">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export function Experience() {
  const { m } = useMessages()
  return (
    <Section id="experience" title={m.experience.title}>
      <div className="grid gap-20">
        {m.experience.jobs.map((job) => (
          <article key={job.company} className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <header className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <h3 className="display text-[clamp(48px,6vw,80px)] text-fg">{job.company}</h3>
                <p className="mt-3 text-[17px] leading-6 font-medium text-fg">{job.role}</p>
                <p className="mt-1 font-mono text-[13px] leading-5 text-muted">
                  <span className="tnum">{job.period}</span>
                  <br />
                  {job.place}
                </p>
              </div>
            </header>
            <div className="lg:col-span-8">
              {job.summary ? <p className="mb-6 max-w-[60ch] text-[17px] leading-7 text-fg-2">{job.summary}</p> : null}
              <ul className="border-t border-line">
                {job.items.map((it) => (
                  <li key={it.name} className="grid gap-2 border-b border-line py-6 md:grid-cols-[200px_1fr] md:gap-8">
                    <h4 className="text-[17px] leading-6 font-medium text-fg">{it.name}</h4>
                    <div className="grid gap-3">
                      <p className="text-[16px] leading-7 text-fg-2">{it.text}</p>
                      <Stack label={m.projects.labels.stack} value={it.stack} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Skills() {
  const { m } = useMessages()
  return (
    <Section id="skills" title={m.skills.title}>
      <div className="border-t border-line">
        {m.skills.groups.map((g) => (
          <div key={g.name} className="grid gap-3 border-b border-line py-6 md:grid-cols-12 md:gap-10 md:py-8">
            <h3 className="text-[20px] leading-7 font-medium text-fg md:col-span-4">{g.name}</h3>
            <ul className="columns-2 gap-8 text-[16px] leading-8 text-fg-2 sm:columns-3 md:col-span-8">
              {g.items.map((s) => (
                <li key={s} className="break-inside-avoid">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Education() {
  const { m } = useMessages()
  return (
    <section aria-labelledby="education-title" className="pb-20 md:pb-32">
      <Container>
        <h2 id="education-title" className="mb-8 text-[clamp(28px,3.4vw,40px)] leading-[1.15] font-[450] text-fg">
          {m.education.title}
        </h2>
        <ul className="border-t border-line">
          {m.education.items.map((e) => (
            <li key={e.name} className="grid gap-1 border-b border-line py-5 md:grid-cols-12 md:gap-10">
              <p className="text-[17px] leading-6 text-fg md:col-span-7">{e.name}</p>
              <p className="text-[15px] leading-6 text-fg-2 md:col-span-3">{e.org}</p>
              <p className="tnum font-mono text-[13px] leading-6 text-muted md:col-span-2 md:text-right">{e.date}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export function Contact() {
  const { m } = useMessages()
  const c = m.contact
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }
  return (
    <Section id="contact" title={c.title}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <p className="max-w-[44ch] text-[19px] leading-8 text-fg-2">{c.text}</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-8 inline-block text-[clamp(22px,3.6vw,46px)] leading-[1.1] font-[450] break-all text-fg transition-colors duration-150 hover:text-accent-ink sm:break-normal"
          >
            <span className="link-line">{site.email}</span>
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className={`${btn.base} ${btn.primary}`}>
              {c.write}
            </a>
            <button type="button" onClick={copy} className={`${btn.base} ${btn.secondary}`}>
              {copied ? <Check size={16} strokeWidth={1.5} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.5} aria-hidden="true" />}
              <span aria-live="polite">{copied ? c.copied : c.copy}</span>
            </button>
          </div>
        </div>

        <div className="grid content-start gap-8 lg:col-span-4">
          <ul className="border-t border-line text-[16px]">
            <li className="border-b border-line">
              <ExtLink href={site.linkedin} className="flex min-h-14 items-center gap-3 text-fg hover:text-accent-ink">
                <LinkedInIcon className="text-muted" />
                LinkedIn
                <span className="ml-auto font-mono text-[12px] text-muted">mohammedamir-ammar</span>
              </ExtLink>
            </li>
            <li className="border-b border-line">
              <ExtLink href={site.github} className="flex min-h-14 items-center gap-3 text-fg hover:text-accent-ink">
                <GitHubIcon className="text-muted" />
                GitHub
                <span className="ml-auto font-mono text-[12px] text-muted">amirammarprog</span>
              </ExtLink>
            </li>
            <li className="border-b border-line">
              <a href={site.phoneHref} className="flex min-h-14 items-center gap-3 text-fg hover:text-accent-ink">
                <span className="w-4" aria-hidden="true" />
                {c.phone}
                <span className="tnum ml-auto font-mono text-[12px] text-muted">{site.phone}</span>
              </a>
            </li>
          </ul>
          <div>
            <h3 className="font-mono text-[12px] leading-4 text-muted">{c.cvTitle}</h3>
            <div className="mt-3 grid gap-2">
              <a href={site.cv.en} download lang="en" className={`${btn.base} ${btn.secondary} justify-start`}>
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                {c.cvEn}
              </a>
              <a href={site.cv.fr} download lang="fr" className={`${btn.base} ${btn.secondary} justify-start`}>
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                {c.cvFr}
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

export function Footer() {
  const { m } = useMessages()
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-wrap items-center justify-between gap-4 text-[13px] leading-5 text-muted">
        <p>
          © 2026 {site.name}. {m.footer.built}
        </p>
        <a href="#home" className="link-line inline-flex min-h-11 items-center text-fg-2 hover:text-fg">
          {m.footer.top}
        </a>
      </Container>
    </footer>
  )
}
