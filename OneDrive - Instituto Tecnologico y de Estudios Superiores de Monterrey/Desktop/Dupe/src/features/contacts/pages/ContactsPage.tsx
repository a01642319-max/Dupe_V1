import { useState } from 'react';
import { Search, Plus, Filter, ArrowUpDown, MoreHorizontal, Mail, Phone } from 'lucide-react';

const mockContacts = [
  { id: '1', firstName: 'Juan', lastName: 'Pérez', emails: ['juan@example.com'], phones: ['+52 55 1234 5678'], createdAt: '2023-10-01' },
  { id: '2', firstName: 'María', lastName: 'García', emails: ['maria@example.com'], phones: ['+52 55 8765 4321'], createdAt: '2023-10-05' },
  { id: '3', firstName: 'Carlos', lastName: 'López', emails: ['carlos@example.com'], phones: ['+52 81 1122 3344'], createdAt: '2023-09-20' },
];

export default function ContactsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Contactos</h2>
          <p className="text-muted-foreground">Gestiona tu agenda de clientes e interesados</p>
        </div>
        <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 gap-2 transition-colors">
          <Plus size={16} />
          <span>Agregar Contacto</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-card p-4 rounded-lg border border-border shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar por nombre, email o teléfono..."
            className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 pl-9 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-muted h-10 px-4 py-2 gap-2 text-sm font-medium transition-colors w-full sm:w-auto">
            <Filter size={16} />
            <span>Filtros</span>
          </button>
          <button className="inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-muted h-10 px-4 py-2 gap-2 text-sm font-medium transition-colors w-full sm:w-auto">
            <ArrowUpDown size={16} />
            <span>Ordenar</span>
          </button>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-medium">Nombre</th>
                <th className="px-6 py-4 font-medium hidden md:table-cell">Contacto</th>
                <th className="px-6 py-4 font-medium hidden lg:table-cell">Fecha Registro</th>
                <th className="px-6 py-4 font-medium text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {mockContacts.map((contact) => (
                <tr key={contact.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-foreground">{contact.firstName} {contact.lastName}</div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell space-y-1">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail size={14} className="shrink-0" />
                      <span>{contact.emails[0]}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone size={14} className="shrink-0" />
                      <span>{contact.phones[0]}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell text-muted-foreground">
                    {contact.createdAt}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="inline-flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-muted">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {mockContacts.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                    No se encontraron contactos.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
