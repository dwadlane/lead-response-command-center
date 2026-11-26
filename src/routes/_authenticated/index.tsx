import { createFileRoute } from '@tanstack/react-router'
import { IS_PUBLIC_TOOL } from '@/lib/links'
import { Dashboard } from '@/features/dashboard'
import { LeakCalculator } from '@/features/leak-calculator'

export const Route = createFileRoute('/_authenticated/')({
  component: IS_PUBLIC_TOOL ? LeakCalculator : Dashboard,
})
