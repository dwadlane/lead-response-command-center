import { Link } from '@tanstack/react-router'
import { IS_PUBLIC_TOOL } from '@/lib/links'

export function NotFoundError() {
  return (
    <div className='flex h-svh flex-col items-center justify-center gap-3 px-4 text-center'>
      <h1 className='text-6xl'>Page not found</h1>
      <p className='text-muted-foreground'>
        {IS_PUBLIC_TOOL ? 'That link does not exist.' : 'This demo has two pages.'}
      </p>
      <Link to='/' className='g2-btn mt-4'>
        {IS_PUBLIC_TOOL ? 'Back to the Leak Calculator' : 'Back to the Dashboard'}
      </Link>
    </div>
  )
}
