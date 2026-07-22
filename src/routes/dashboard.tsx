import { createFileRoute, Outlet, Link } from '@tanstack/react-router'
import { Calendar, LayoutDashboard, Settings, LogOut, Users } from 'lucide-react'

export const Route = createFileRoute('/dashboard')({
  component: DashboardLayout,
})

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#040f1a] flex flex-col md:flex-row font-sans text-rr-white selection:bg-rr-gold selection:text-rr-navy-dark">
      {/* Sidebar */}
      <aside className="w-full md:w-72 border-r border-rr-silver/10 bg-[#05111c] flex flex-col">
        <div className="p-6 border-b border-rr-silver/10">
          <Link to="/" className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rr-gold to-rr-gold-light flex items-center justify-center font-display font-bold text-rr-navy-dark text-xs">
              RR
            </div>
            <span className="font-display font-semibold text-xl tracking-wider text-rr-white">
              ADMIN
            </span>
          </Link>
          <p className="text-xs text-rr-silver font-sans">Panel de Control Interno</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold text-rr-silver hover:bg-rr-silver/5 hover:text-rr-white transition-colors"
            activeProps={{ className: '!bg-rr-gold/10 !text-rr-gold' }}
            activeOptions={{ exact: true }}
          >
            <LayoutDashboard size={18} />
            Resumen
          </Link>
          <Link
            to="/dashboard/agenda"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold text-rr-silver hover:bg-rr-silver/5 hover:text-rr-white transition-colors"
            activeProps={{ className: '!bg-rr-gold/10 !text-rr-gold' }}
          >
            <Calendar size={18} />
            Agendamiento
          </Link>
          <Link
            to="/dashboard" // Placeholder
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold text-rr-silver/50 cursor-not-allowed"
          >
            <Users size={18} />
            Prospectos (Próximamente)
          </Link>
          <Link
            to="/dashboard" // Placeholder
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold text-rr-silver/50 cursor-not-allowed"
          >
            <Settings size={18} />
            Configuración (Próximamente)
          </Link>
        </nav>

        <div className="p-4 border-t border-rr-silver/10">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold text-rr-silver hover:bg-red-500/10 hover:text-red-400 transition-colors"
          >
            <LogOut size={18} />
            Cerrar Sesión / Volver a la Web
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto relative">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rr-gold/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
