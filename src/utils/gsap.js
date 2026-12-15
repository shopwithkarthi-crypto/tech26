/**
 * Single registration point for GSAP plugins. Import gsap, ScrollTrigger and
 * useGSAP from here so plugins are registered exactly once. `useGSAP` scopes
 * every tween and ScrollTrigger to a component and reverts them on unmount.
 */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, useGSAP }
