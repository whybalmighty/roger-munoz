import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { EASE } from '../lib/animate'

export function Hero() {
  const reduce = useReducedMotion()

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  })

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex overflow-hidden bg-navy"
    >
      {/* Left content panel */}
      <div className="relative z-10 flex flex-col justify-center px-6 lg:px-16 xl:px-24 pt-20 pb-16 w-full lg:w-[58%]">
        {/* Role context */}
        <motion.p
          {...fade(0.2)}
          className="text-gold font-body font-[400] text-[11px] tracking-[0.22em] uppercase mb-7"
        >
          President, Managing Director &amp; Co-Founding Director
        </motion.p>

        {/* Name */}
        <motion.h1
          {...fade(0.35)}
          className="font-display font-[700] text-cream leading-[0.92] tracking-[-0.01em] mb-7"
          style={{ fontSize: 'clamp(64px, 9vw, 120px)' }}
        >
          Roger O.
          <br />
          Munoz
        </motion.h1>

        {/* Sector tagline */}
        <motion.p
          {...fade(0.5)}
          className="text-muted font-body font-[300] text-[13px] tracking-[0.1em] leading-relaxed mb-10 max-w-[420px]"
        >
          Pharma &nbsp;·&nbsp; Biotech &nbsp;·&nbsp; JV Ventures
          <br />
          Township Development &nbsp;·&nbsp; Renewable Energy
        </motion.p>

        {/* CTAs */}
        <motion.div {...fade(0.62)} className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gold text-navy font-body font-[500] text-[12px] tracking-[0.1em] uppercase whitespace-nowrap hover:bg-gold-light active:scale-[0.98] transition-all duration-200"
          >
            View Portfolio
            <ArrowRight size={13} weight="bold" />
          </a>
          <a
            href="https://www.linkedin.com/in/romunoz/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 border border-gold/50 text-gold font-body font-[400] text-[12px] tracking-[0.1em] uppercase whitespace-nowrap hover:border-gold hover:text-gold-light active:scale-[0.98] transition-all duration-200"
          >
            Connect on LinkedIn
          </a>
        </motion.div>

        {/* Thin gold baseline accent */}
        <motion.div
          initial={reduce ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: EASE }}
          style={{ transformOrigin: 'left' }}
          className="mt-16 h-px w-24 bg-gold/40"
        />
      </div>

      {/* Right visual panel - desktop only */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[44%] overflow-hidden">
        <img
          src="https://picsum.photos/seed/manila-executive-dark-night/800/1100"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          loading="eager"
        />
        {/* Left-to-right gradient blend */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/70 to-navy/20" />
        {/* Top and bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-transparent to-navy/40" />
      </div>

      {/* Bottom section divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </section>
  )
}
