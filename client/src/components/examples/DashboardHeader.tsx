import { ThemeProvider } from '../ThemeProvider'
import { DashboardHeader } from '../DashboardHeader'

export default function DashboardHeaderExample() {
  return (
    <ThemeProvider defaultTheme="dark">
      <DashboardHeader />
    </ThemeProvider>
  )
}
