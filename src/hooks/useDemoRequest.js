import { useContext } from 'react'
import { DemoRequestContext } from '@/context/demo-request-context.js'

/** `openDemoRequest(productSlug?)` opens the demo request dialog. */
export const useDemoRequest = () => useContext(DemoRequestContext)
