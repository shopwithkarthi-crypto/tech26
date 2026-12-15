import { ThemeProvider } from '@/context/ThemeProvider.jsx'
import { SmoothScrollProvider } from '@/context/SmoothScrollProvider.jsx'
import AppRoutes from '@/routes/AppRoutes.jsx'

export default function App() {
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <AppRoutes />
      </SmoothScrollProvider>
    </ThemeProvider>
  )
}
