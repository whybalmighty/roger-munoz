import { motion, useReducedMotion } from 'motion/react'
import { EASE } from '../lib/animate'

const endorsements = [
  { count: '48', skill: 'Venture Capital' },
  { count: '34', skill: 'Joint Ventures' },
  { count: '33', skill: 'Negotiation' },
  { count: '30', skill: 'Business Strategy' },
  { count: '26', skill: 'Mergers & Acquisitions' },
  { count: '16', skill: 'Entrepreneurship' },
]

export function Endorsements() {
  const reduce = useReducedMotion()

  return (
    <section id="endorsements" className="bg-navy-mid py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="h-px w-16 bg-gold mb-12" />
          <h2
            className="font-display font-[600] text-cream leading-[0.95] tracking-tight mb-4"
            style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}
          >
            LinkedIn Endorsements
          </h2>
          <p className="text-muted font-body font-[300] text-sm mb-16">
            Peer-validated expertise across core practice areas.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0 border border-gold/12">
          {endorsements.map((item, i) => (
            <motion.div
              key={item.skill}
              initial={reduce ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.7,
                delay: i * 0.07,
                ease: EASE,
              }}
              className={[
                'p-8 lg:p-10 flex flex-col items-center text-center',
                i < endorsements.length - 1 ? 'border-r border-gold/12' : '',
              ].join(' ')}
            >
              <span
                className="font-display font-[700] text-gold leading-none mb-3"
                style={{ fontSize: 'clamp(48px, 5vw, 72px)' }}
              >
                {item.count}
              </span>
              <span className="text-muted font-body font-[300] text-[11px] tracking-[0.06em] leading-snug">
                {item.skill}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
