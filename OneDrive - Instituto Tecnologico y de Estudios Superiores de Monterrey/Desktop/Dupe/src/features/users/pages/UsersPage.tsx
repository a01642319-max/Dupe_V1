import { useState } from 'react';
import { Shield, Users, Key, Plus, MoreHorizontal } from 'lucide-react';

const mockUsers = [
  { id: '1', name: 'Admin Principal', email: 'admin@estatecrm.com', role: 'Administrador', status: 'Activo' },
  { id: '2', name: 'Asesor Ventas 1', email: 'asesor1@estatecrm.com', role: 'Agente', status: 'Activo' },
  { id: '3', name: 'Contabilidad', email: 'conta@estatecrm.com', role: 'Visor', status: 'Inactivo' },
];

export default function UsersPage() {
  const [activeTab, setActiveTab] = useState<'users' | 'roles' | 'permissions'>('users');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Usuarios y Permisos</h2>
          <p className="text-muted-foreground">Administra los accesos de tu equipo</p>
        </div>
        {activeTab === 'users' && (
          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 gap-2 transition-colors">
            <Plus size={16} />
            <span>Agregar Usuario</span>
          </button>
        )}
      </div>

      <div className="flex space-x-1 border-b border-border overflow-x-auto pb-[1px]">
        <button 
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'users' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}
        >
          <Users size={16} /> Usuarios
        </button>
        <button 
          onClick={() => setActiveTab('roles')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'roles' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}
        >
          <Shield size={16} /> Roles
        </button>
        <button 
          onClick={() => setActiveTab('permissions')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'permissions' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}
        >
          <Key size={16} /> Permisos
        </button>
      </div>

      {activeTab === 'users' && (
        <div className="grid gap-4 md:grid-cols-3 mb-6 animate-in slide-in-from-bottom-2 fade-in duration-300">
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="text-sm font-medium text-muted-foreground mb-2">Total Usuarios</div>
            <div className="text-3xl font-bold">3<span className="text-sm text-muted-foreground font-normal ml-2">/ 5 (Plan Pro)</span></div>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="text-sm font-medium text-muted-foreground mb-2">Agentes Activos</div>
            <div className="text-3xl font-bold">1</div>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="text-sm font-medium text-muted-foreground mb-2">Administradores</div>
            <div className="text-3xl font-bold">1</div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="rounded-md border border-border bg-card overflow-hidden shadow-sm animate-in slide-in-from-bottom-2 fade-in duration-300 delay-100">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-medium">Usuario</th>
                  <th className="px-6 py-4 font-medium">Rol</th>
                  <th className="px-6 py-4 font-medium">Estado</th>
                  <th className="px-6 py-4 font-medium text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {mockUsers.map((user) => (
                  <tr key={user.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground">{user.name}</div>
                      <div className="text-xs text-muted-foreground">{user.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-primary/10 text-primary border-transparent">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${user.status === 'Activo' ? 'bg-green-500/10 text-green-500' : 'bg-muted text-muted-foreground'} border-transparent`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="inline-flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-muted">
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'roles' && (
        <div className="p-8 text-center bg-card rounded-lg border border-border animate-in fade-in duration-300">
          <Shield className="mx-auto h-12 w-12 text-muted-foreground mb-4 opacity-50" />
          <h3 className="text-lg font-medium text-foreground">Gestión de Roles</h3>
          <p className="max-w-md mx-auto mt-2 text-sm text-muted-foreground">Aquí podrás crear y editar roles personalizados (ej. Gerente, Coordinador) para asignar a tus usuarios.</p>
        </div>
      )}

      {activeTab === 'permissions' && (
        <div className="p-8 text-center bg-card rounded-lg border border-border animate-in fade-in duration-300">
          <Key className="mx-auto h-12 w-12 text-muted-foreground mb-4 opacity-50" />
          <h3 className="text-lg font-medium text-foreground">Matriz de Permisos</h3>
          <p className="max-w-md mx-auto mt-2 text-sm text-muted-foreground">Visualiza qué módulos y acciones puede realizar cada uno de los roles configurados en tu plan.</p>
        </div>
      )}
    </div>
  );
}
