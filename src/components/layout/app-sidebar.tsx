import { Link, useLocation } from '@tanstack/react-router'
import { Calculator, LayoutDashboard, PhoneCall } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar'
import { CALL_URL, IS_PUBLIC_TOOL } from '@/lib/links'

const items = IS_PUBLIC_TOOL
  ? ([{ title: 'Leak Calculator', url: '/', icon: Calculator }] as const)
  : ([
      { title: 'Dashboard', url: '/', icon: LayoutDashboard },
      { title: 'Leak Calculator', url: '/leak-calculator', icon: Calculator },
    ] as const)

export function AppSidebar() {
  const { setOpenMobile } = useSidebar()
  const path = useLocation({ select: (l) => l.pathname })
  return (
    <Sidebar collapsible='icon' variant='sidebar'>
      <SidebarHeader>
        <div className='flex items-center gap-3 px-2 py-1.5'>
          <div
            className='flex size-8 shrink-0 items-center justify-center rounded-[10px] text-sm font-extrabold text-white'
            style={{ background: 'var(--grad)' }}
            aria-hidden
          >
            G2
          </div>
          <div className='grid leading-tight group-data-[collapsible=icon]:hidden'>
            <span className='font-heading text-sm font-extrabold'>
              {IS_PUBLIC_TOOL ? 'Leak Calculator' : 'Lead Response'}
            </span>
            <span className='text-xs text-muted-foreground'>
              {IS_PUBLIC_TOOL ? 'Gaps2Gains' : 'Command Center'}
            </span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Views</SidebarGroupLabel>
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton
                  asChild
                  isActive={path === item.url}
                  tooltip={item.title}
                >
                  <Link to={item.url} onClick={() => setOpenMobile(false)}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <a
          href={CALL_URL}
          target='_blank'
          rel='noreferrer'
          className='g2-btn text-sm group-data-[collapsible=icon]:hidden'
        >
          <PhoneCall className='size-4' />
          Free 15-Minute Call
        </a>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
