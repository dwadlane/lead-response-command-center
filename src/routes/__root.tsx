import { createRootRoute, Outlet } from '@tanstack/react-router'
import { NotFoundError } from '@/features/errors/not-found-error'

export const Route = createRootRoute({
  component: () => <Outlet />,
  notFoundComponent: NotFoundError,
})
