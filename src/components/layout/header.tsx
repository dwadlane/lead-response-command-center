import { IS_PUBLIC_TOOL } from '@/lib/links'
import { cn } from '@/lib/utils'
import { FontSize } from '@/components/font-size'
import { ThemeSwitch } from '@/components/theme-switch'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'

export function Header({ title }: { title: string }) {
  return (
    <header className='sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur'>
      <div className={cn('flex h-14 items-center gap-2 px-3 sm:gap-3 sm:px-4')}>
        <SidebarTrigger variant='ghost' />
        <Separator orientation='vertical' className='hidden h-6 sm:block' />
        <span className='hidden truncate font-heading text-base font-extrabold sm:inline sm:text-lg'>
          {title}
        </span>
        <span className='ms-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-tint px-2.5 py-1 text-xs font-bold'>
          <span className='size-2 rounded-full bg-leak' aria-hidden />
          {IS_PUBLIC_TOOL ? 'Gaps2Gains' : 'Demo with sample data'}
        </span>
        <FontSize />
        <ThemeSwitch />
      </div>
    </header>
  )
}
