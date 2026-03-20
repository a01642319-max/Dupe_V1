import { Outlet, NavLink } from "react-router-dom"
import { LayoutDashboard, Users, Building, FileText, Settings, Menu, Bell, Search, Globe, ChevronDown, Shield } from "lucide-react"

// Temporary Sidebar & Topbar for FASE 1
export default function RootLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-border bg-card hidden md:flex md:flex-col transition-all">
        <div className="h-16 flex items-center px-6 border-b border-border font-bold text-xl tracking-tight">
          <span className="text-primary">Estate</span>CRM
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" />
          <NavItem to="/contacts" icon={<Users size={20} />} label="Contactos" />
          <NavItem to="/properties" icon={<Building size={20} />} label="Propiedades" />
          <NavItem to="/leads" icon={<Users size={20} />} label="Interesados" />
          <NavItem to="/web" icon={<Globe size={20} />} label="Página Web" />
          <NavItem to="/billing" icon={<FileText size={20} />} label="Facturación" />
        </nav>

        <div className="p-4 border-t border-border space-y-1">
          <NavItem to="/users" icon={<Shield size={20} />} label="Usuarios" />
          <NavItem to="/settings" icon={<Settings size={20} />} label="Configuración" />
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Topbar */}
        <header className="h-16 flex-shrink-0 border-b border-border bg-card flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 rounded-md hover:bg-muted text-muted-foreground">
              <Menu size={20} />
            </button>
            <div className="hidden sm:flex relative max-w-md w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar propiedades, contactos..."
                className="w-full bg-muted border-none rounded-md pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-full hover:bg-muted text-muted-foreground">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
            </button>
            
            <div className="flex items-center gap-2 cursor-pointer hover:bg-muted p-1 pr-2 rounded-full transition-colors">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium text-sm">
                RM
              </div>
              <ChevronDown size={16} className="text-muted-foreground" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-muted/20 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function NavItem({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) {
  return (
    <NavLink 
      to={to} 
      className={({isActive}) => `flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors ${isActive ? 'bg-primary text-primary-foreground font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  )
}
