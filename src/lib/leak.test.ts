import { describe, expect, it } from 'vitest'
import { calculateLeak } from './leak'

describe('calculateLeak', () => {
  it('multiplies the four inputs the way the on-screen formula says', () => {
    const r = calculateLeak({
      monthlyInquiries: 240,
      unansweredPercent: 20,
      closeRatePercent: 30,
      averageJobValue: 650,
    })
    expect(r.lostInquiries).toBeCloseTo(48)
    expect(r.lostJobs).toBeCloseTo(14.4)
    expect(r.monthlyLoss).toBeCloseTo(9360)
    expect(r.yearlyLoss).toBeCloseTo(112320)
  })

  it('returns zero when nothing goes unanswered', () => {
    const r = calculateLeak({
      monthlyInquiries: 500,
      unansweredPercent: 0,
      closeRatePercent: 40,
      averageJobValue: 900,
    })
    expect(r.monthlyLoss).toBe(0)
    expect(r.yearlyLoss).toBe(0)
  })

  it('clamps percents to 0-100 and ignores negatives and NaN', () => {
    const r = calculateLeak({
      monthlyInquiries: 100,
      unansweredPercent: 250,
      closeRatePercent: -5,
      averageJobValue: Number.NaN,
    })
    expect(r.lostInquiries).toBe(100)
    expect(r.lostJobs).toBe(0)
    expect(r.monthlyLoss).toBe(0)
  })
})

describe('calculateLeak inputs', () => {
  it('reports the clamped values it actually used', () => {
    const { used, lostInquiries } = calculateLeak({
      monthlyInquiries: 100,
      unansweredPercent: 150,
      closeRatePercent: -10,
      averageJobValue: 100,
    })

    expect(used.unansweredPercent).toBe(100)
    expect(used.closeRatePercent).toBe(0)
    expect(lostInquiries).toBe(100)
  })
})
