import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

const KEY = 'g2-demo-font-px'
const MIN = 14
const MAX = 22

export function FontSize() {
  const [px, setPx] = useState(() => {
    const saved = Number(localStorage.getItem(KEY))
    return saved >= MIN && saved <= MAX ? saved : 16
  })
  useEffect(() => {
    document.documentElement.style.fontSize = `${px}px`
    localStorage.setItem(KEY, String(px))
  }, [px])
  return (
    <div className='flex items-center' role='group' aria-label='Text size'>
      <Button
        variant='ghost'
        size='sm'
        className='px-2 text-xs font-bold'
        onClick={() => setPx((p) => Math.max(MIN, p - 2))}
        disabled={px <= MIN}
        aria-label='Smaller text'
      >
        A-
      </Button>
      <Button
        variant='ghost'
        size='sm'
        className='px-2 text-base font-bold'
        onClick={() => setPx((p) => Math.min(MAX, p + 2))}
        disabled={px >= MAX}
        aria-label='Larger text'
      >
        A+
      </Button>
    </div>
  )
}
