import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { LinkedinLogo, List, X } from '@phosphor-icons/react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Roles', href: '#roles' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0.05 }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-navy/95 backdrop-blur-md border-b border-gold/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          <a
            href="#hero"
            className="font-display text-lg text-cream tracking-tight hover:text-gold transition-colors duration-200"
          >
            Roger O. Munoz
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-muted hover:text-cream text-[12px] font-body font-[400] tracking-[0.08em] uppercase transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://www.linkedin.com/in/romunoz/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-muted hover:text-gold transition-colors duration-200"
            >
              <LinkedinLogo size={18} />
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-muted hover:text-cream transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <List size={22} />}
          </button>
        </div>
      </motion.nav>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="fixed top-16 left-0 right-0 z-40 bg-navy-mid border-b border-gold/15 md:hidden"
        >
          <div className="px-6 py-6 flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-cream text-sm font-body tracking-[0.08em] uppercase"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://www.linkedin.com/in/romunoz/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gold text-sm font-body"
              onClick={() => setMenuOpen(false)}
            >
              <LinkedinLogo size={16} />
              LinkedIn
            </a>
          </div>
        </motion.div>
      )}
    </>
  )
}
