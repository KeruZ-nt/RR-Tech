import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/')({
  // For now, redirect the dashboard root directly to the agenda view
  beforeLoad: () => {
    throw redirect({
      to: '/dashboard/agenda',
    })
  },
  component: () => null,
})
