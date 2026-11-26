import { createFileRoute } from '@tanstack/react-router'
import { LeakCalculator } from '@/features/leak-calculator'

export const Route = createFileRoute('/_authenticated/leak-calculator')({
  component: LeakCalculator,
})
