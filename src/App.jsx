import { ThemeProvider } from '@/context/ThemeProvider.jsx'
import { SmoothScrollProvider } from '@/context/SmoothScrollProvider.jsx'
import { DemoRequestProvider } from '@/context/DemoRequestProvider.jsx'
import AppRoutes from '@/routes/AppRoutes.jsx'

export default function App() {
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <DemoRequestProvider>
          <AppRoutes />
        </DemoRequestProvider>
      </SmoothScrollProvider>
    </ThemeProvider>
  )
}
