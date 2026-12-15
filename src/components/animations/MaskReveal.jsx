import { motion, useReducedMotion } from 'motion/react'
import { easing } from '@/config/theme.js'

const hiddenClip = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
}

/**
 * Clip-path reveal for images and interface mockups: the frame wipes open
 * while its content settles from a slight zoom.
 */
export default function MaskReveal({ children, className, direction = 'up', delay = 0 }) {
  const reducedMotion = useReducedMotion()
  if (reducedMotion) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial={{ clipPath: hiddenClip[direction] }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.3, ease: easing.inOutQuart, delay }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.6, ease: easing.outExpo, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
