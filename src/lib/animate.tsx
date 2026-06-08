import { motion, useReducedMotion } from 'motion/react'

export const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

export function FadeIn({
  children,
  delay = 0,
  className = '',
  amount = 0.15,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  amount?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
