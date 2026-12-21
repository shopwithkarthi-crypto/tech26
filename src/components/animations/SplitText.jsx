import { createElement } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { easing } from '@/config/theme.js'

const container = {
  hidden: {},
  visible: ({ stagger, delay }) => ({
    transition: { staggerChildren: stagger, delayChildren: delay },
  }),
}

const piece = {
  hidden: { y: '115%' },
  visible: { y: '0%', transition: { duration: 1, ease: easing.outExpo } },
}

/**
 * Staggered word or character reveal behind a mask. Screen readers get the
 * plain sentence; the animated pieces are hidden from assistive technology.
 *
 * @param {'word'|'char'} by        Split granularity.
 * @param {'inView'|'mount'} trigger When the reveal starts.
 */
export default function SplitText({
  text,
  as = 'span',
  by = 'word',
  trigger = 'inView',
  delay = 0,
  stagger,
  className,
}) {
  const reducedMotion = useReducedMotion()
  if (reducedMotion) return createElement(as, { className }, text)

  const MotionTag = motion[as] ?? motion.span
  const words = text.split(' ')
  const timing = { stagger: stagger ?? (by === 'char' ? 0.025 : 0.07), delay }
  const triggerProps =
    trigger === 'mount'
      ? { initial: 'hidden', animate: 'visible' }
      : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.5 } }

  return (
    <MotionTag className={className} variants={container} custom={timing} {...triggerProps}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={`${word}-${wordIndex}`}>
            {/* Padding widens the mask for descenders and for the last letter, which
                negative tracking pulls past the box; the margins cancel it out. */}
            <span className="-mb-[0.14em] -mr-[0.08em] inline-block overflow-hidden pb-[0.14em] pr-[0.08em] align-top">
              {by === 'char' ? (
                word.split('').map((char, charIndex) => (
                  <motion.span key={charIndex} className="inline-block" variants={piece}>
                    {char}
                  </motion.span>
                ))
              ) : (
                <motion.span className="inline-block" variants={piece}>
                  {word}
                </motion.span>
              )}
            </span>
            {wordIndex < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </MotionTag>
  )
}
