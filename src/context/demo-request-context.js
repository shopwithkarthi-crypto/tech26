import { createContext } from 'react'

export const DemoRequestContext = createContext({
  openDemoRequest: () => {},
  prefetchDemoRequest: () => {},
})
