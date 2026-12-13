import type { AnchorHTMLAttributes, ReactNode, SVGProps } from 'react'
import { useMessages } from '../i18n'

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

/** External link that opens in a new tab and says so to screen readers. */
export function ExtLink({ children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }) {
  const { m } = useMessages()
  return (
    <a target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> {m.a11y.newTab}</span>
    </a>
  )
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</div>
}

export function Section({
  id,
  title,
  children,
  tone,
  wash = false,
}: {
  id: string
  title: string
  children: ReactNode
  tone?: 'violet' | 'teal' | 'blue' | 'amber' | 'rose'
  wash?: boolean
}) {
  return (
    <section
      id={id}
      data-tone={tone}
      aria-labelledby={`${id}-title`}
      className={`border-t border-line py-16 md:py-24 ${wash ? 'wash' : ''}`}
    >
      <Container>
        <h2 id={`${id}-title`} data-reveal="title" className="display mask mb-8 text-[clamp(44px,7.2vw,108px)] text-fg md:mb-12">
          <span>{title}</span>
        </h2>
        {children}
      </Container>
    </section>
  )
}

export const btn = {
  base: 'inline-flex h-10 items-center justify-center gap-2 rounded-[9px] px-4 text-[14px] font-medium transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.98] select-none',
  primary: 'bg-fg text-bg hover:bg-accent hover:text-on-accent',
  secondary: 'border border-line-strong bg-surface text-fg hover:border-fg hover:bg-raised',
}

export function Stack({ label, value }: { label: string; value: string }) {
  return (
    <p className="font-mono text-[12px] leading-5 text-muted">
      <span className="sr-only">{label}: </span>
      {value}
    </p>
  )
}
