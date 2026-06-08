import { LinkedinLogo } from '@phosphor-icons/react'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy border-t border-gold/15 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-5">
        <span className="font-display font-[400] text-cream/60 text-base">
          Roger O. Munoz
        </span>

        <span className="text-muted font-body font-[300] text-[12px] tracking-[0.06em]">
          Makati City, Philippines &nbsp;·&nbsp; {year}
        </span>

        <a
          href="https://www.linkedin.com/in/romunoz/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-muted hover:text-gold transition-colors duration-200"
          aria-label="LinkedIn Profile"
        >
          <LinkedinLogo size={16} />
          <span className="font-body font-[300] text-[12px] tracking-[0.04em]">
            LinkedIn
          </span>
        </a>
      </div>
    </footer>
  )
}
