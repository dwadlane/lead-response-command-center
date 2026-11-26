import { cn } from '@/lib/utils'

export function Main({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <main
      id='content'
      className={cn('mx-auto w-full max-w-6xl px-4 py-6 sm:px-6', className)}
      {...props}
    />
  )
}
