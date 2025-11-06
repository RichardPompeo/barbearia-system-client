import { RootRoute, Router, createRoute, Outlet } from '@tanstack/react-router'
import { Header } from './components/Header'
import { Dashboard } from './pages/Dashboard'
import { Clients } from './pages/Clients'
import { Barbers } from './pages/Barbers'
import { Services } from './pages/Services'
import { Appointments } from './pages/Appointments'

const rootRoute = new RootRoute({
  component: () => (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  ),
})

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Dashboard,
})

const clientsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/clients',
  component: Clients,
})

const barbersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/barbers',
  component: Barbers,
})

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/services',
  component: Services,
})

const appointmentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/appointments',
  component: Appointments,
})

const routeTree = rootRoute.addChildren([
  dashboardRoute,
  clientsRoute,
  barbersRoute,
  servicesRoute,
  appointmentsRoute,
])

export const router = new Router({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
