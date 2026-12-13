'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

type BaseProps = { children: ReactNode; className?: string }

/** Fades and slides a single block in when it scrolls into view. */
export function Reveal({ children, className, delay = 0, y = 16, x = 0 }: BaseProps & { delay?: number; y?: number; x?: number }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** Container that staggers its <Item> children. Use onMount for above-the-fold content. */
export function Stagger({ children, className, delay = 0, gap = 0.08, onMount = false }: BaseProps & { delay?: number; gap?: number; onMount?: boolean }) {
  const reduceMotion = useReducedMotion()
  const variants: Variants = { hidden: {}, show: { transition: { delayChildren: delay, staggerChildren: gap } } }
  return (
    <motion.div
      className={className}
      variants={variants}
      initial={reduceMotion ? 'show' : 'hidden'}
      animate={onMount ? 'show' : undefined}
      whileInView={onMount ? undefined : 'show'}
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  )
}

/** A child of <Stagger>. Inherits the parent's hidden/show states. */
export function Item({ children, className, y = 22 }: BaseProps & { y?: number }) {
  const variants: Variants = {
    hidden: { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
  }
  return <motion.div className={className} variants={variants}>{children}</motion.div>
}

/** Gentle, continuous bobbing for floating cards. Disabled for reduced motion. */
export function Float({ children, className, distance = 8, duration = 6, delay = 0 }: BaseProps & { distance?: number; duration?: number; delay?: number }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      animate={reduceMotion ? undefined : { y: [0, -distance, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  )
}