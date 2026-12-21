import { useEffect, useRef } from 'react'
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import SplitText from '@/components/animations/SplitText.jsx'
import Button from '@/components/ui/Button.jsx'
import HeroVisual from '@/components/three/HeroVisual.jsx'
import { whatsappUrl } from '@/config/site.js'
import { paths } from '@/routes/paths.js'
import { easing } from '@/config/theme.js'
import { cn } from '@/utils/cn.js'

export default function HeroSection() {
  const sectionRef = useRef(null)
  const progressRef = useRef(0)
  const reducedMotion = useReducedMotion()

  // Scroll progress through the hero drives the particle scatter and copy fade.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    progressRef.current = value
  })
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -140])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  // Subtle mouse parallax on the headline (fine pointers only).
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const parallaxX = useSpring(pointerX, { stiffness: 60, damping: 20 })
  const parallaxY = useSpring(pointerY, { stiffness: 60, damping: 20 })

  useEffect(() => {
    if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return undefined
    const onMove = (event) => {
      pointerX.set(((event.clientX / window.innerWidth) * 2 - 1) * -14)
      pointerY.set(((event.clientY / window.innerHeight) * 2 - 1) * -8)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [pointerX, pointerY, reducedMotion])

  const fadeUp = (delay) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.1, ease: easing.outExpo, delay },
        }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate min-h-[100svh] overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hairline-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,black,transparent)]" />
        <div className="absolute -right-[20%] top-[-10%] aspect-square w-[85vw] rounded-full bg-[radial-gradient(circle,var(--c-glow),transparent_62%)]" />
      </div>

      <HeroVisual
        progressRef={progressRef}
        className="absolute left-1/2 top-16 aspect-square w-[min(92vw,26rem)] -translate-x-1/2 opacity-80 lg:left-auto lg:right-[-3vw] lg:top-1/2 lg:w-[min(60vw,62rem)] lg:-translate-x-0 lg:-translate-y-1/2 lg:opacity-100"
      />

      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="shell relative flex min-h-[100svh] flex-col justify-end pb-[13vh] pt-[calc(4rem+min(92vw,26rem)*0.7)] lg:pt-36"
      >
        <motion.div style={{ x: parallaxX, y: parallaxY }}>
          <h1 id="hero-title" className="max-w-[10ch] text-display font-semibold">
            <SplitText text="Everything Technology." by="char" trigger="mount" delay={0.15} />
          </h1>
        </motion.div>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <motion.p {...fadeUp(0.7)} className="max-w-[24ch] font-display text-h3 font-medium">
              From A to Z, we build technology that moves businesses forward.
            </motion.p>
            <motion.p {...fadeUp(0.85)} className="mt-5 max-w-[46ch] text-lead text-muted">
              Software, applications, AI, cloud and complete digital solutions — engineered for the
              future.
            </motion.p>
            <motion.div {...fadeUp(1)} className="mt-10 flex flex-wrap items-center gap-3">
              <Button to={paths.contact} size="lg" arrow magnetic>
                Start your project
              </Button>
              <Button to={paths.services} size="lg" variant="secondary" magnetic>
                Explore our services
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <ScrollIndicator />
    </section>
  )
}

function ScrollIndicator() {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'absolute bottom-8 flex flex-col items-center gap-3 max-[359px]:hidden',
        // Sits beside the floating WhatsApp button when there is one.
        whatsappUrl ? 'right-20 lg:right-28' : 'right-[clamp(1.25rem,4.2vw,3.75rem)]',
      )}
    >
      <span className="font-mono text-[11px] text-muted [writing-mode:vertical-rl]">
        Scroll to explore
      </span>
      <span className="relative h-16 w-px overflow-hidden bg-line">
        <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-line_2.2s_var(--ease-in-out-quart)_infinite] bg-accent" />
      </span>
    </div>
  )
}
