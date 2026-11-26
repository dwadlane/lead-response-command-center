export type LeakInputs = {
  monthlyInquiries: number
  unansweredPercent: number
  closeRatePercent: number
  averageJobValue: number
}

export type LeakResult = {
  lostInquiries: number
  lostJobs: number
  monthlyLoss: number
  yearlyLoss: number
  used: LeakInputs
}

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Number.isFinite(n) ? n : 0))

/**
 * Estimated revenue lost to unanswered inquiries.
 *
 *   inquiries lost = monthly inquiries x unanswered %
 *   jobs lost      = inquiries lost x close rate %
 *   dollars lost   = jobs lost x average job value
 *   a year         = a month x 12
 *
 * It is an estimate: it assumes the unanswered inquiries would have closed at
 * the same rate as the ones you do answer.
 */
export function calculateLeak(input: LeakInputs): LeakResult {
  const inquiries = clamp(input.monthlyInquiries, 0, 1_000_000)
  const unanswered = clamp(input.unansweredPercent, 0, 100)
  const close = clamp(input.closeRatePercent, 0, 100)
  const value = clamp(input.averageJobValue, 0, 100_000_000)

  const lostInquiries = inquiries * (unanswered / 100)
  const lostJobs = lostInquiries * (close / 100)
  const monthlyLoss = lostJobs * value
  return {
    lostInquiries,
    lostJobs,
    monthlyLoss,
    yearlyLoss: monthlyLoss * 12,
    used: {
      monthlyInquiries: inquiries,
      unansweredPercent: unanswered,
      closeRatePercent: close,
      averageJobValue: value,
    },
  }
}

export const usd = (n: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.round(n))

export const oneDecimal = (n: number) =>
  new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(n)
