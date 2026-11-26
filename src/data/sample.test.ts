import { describe, expect, it } from 'vitest'
import { inquiries, median, summarize } from './sample'

describe('sample data', () => {
  it('summary numbers match the rows', () => {
    const s = summarize()
    expect(s.total).toBe(inquiries.length)
    expect(s.waiting.every((i) => i.firstReplyMin === null)).toBe(true)
    expect(s.booked.length + s.waiting.length).toBeLessThan(s.total)
    expect(s.atRisk).toBeCloseTo(s.waitingValue * 0.35)
  })
  it('median handles odd and even lists', () => {
    expect(median([3, 1, 2])).toBe(2)
    expect(median([1, 2, 3, 4])).toBe(2.5)
    expect(median([])).toBe(0)
  })
})
