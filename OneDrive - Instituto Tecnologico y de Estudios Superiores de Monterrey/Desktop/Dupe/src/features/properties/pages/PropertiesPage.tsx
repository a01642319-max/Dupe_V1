import { useState } from 'react';
import { Search, Plus, MapPin, Grid, List as ListIcon, Filter } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';

const mockProperties = [
  { id: '1', title: 'Casa estilo minimalista en Valle Alto', price: 4500000, type: 'Casa', status: 'Disponible', bedrooms: 3, bathrooms: 2.5, area: 250, location: 'Monterrey, NL', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80' },
  { id: '2', title: 'Departamento céntrico con amenidades', price: 2800000, type: 'Departamento', status: 'Reservada', bedrooms: 2, bathrooms: 2, area: 110, location: 'San Pedro G.G., NL', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80' },
  { id: '3', title: 'Terreno comercial en avenida', price: 8900000, type: 'Terreno', status: 'Disponible', area: 1500, location: 'Apodaca, NL', image: 'https://images.unsplash.com/photo-1531971589569-0d9370cbe1e5?auto=format&fit=crop&w=800&q=80' },
];

export default function PropertiesPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Mis Propiedades</h2>
          <p className="text-muted-foreground">Administra tu inventario y capta más clientes</p>
        </div>
        <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 gap-2 transition-colors">
          <Plus size={16} />
          <span>Agregar Propiedad</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-card p-4 rounded-lg border border-border shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar por código, título o ubicación..."
            className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 pl-9 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-muted h-10 px-4 py-2 gap-2 text-sm font-medium transition-colors">
            <Filter size={16} />
            <span className="hidden sm:inline">Filtros</span>
          </button>
          
          <div className="flex bg-muted rounded-md p-1 border border-border ml-2">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-sm transition-colors ${viewMode === 'grid' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground'}`}
            >
              <Grid size={16} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-sm transition-colors ${viewMode === 'list' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground'}`}
            >
              <ListIcon size={16} />
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-in slide-in-from-bottom-2 fade-in duration-300">
          {mockProperties.map(property => (
            <Card key={property.id} className="overflow-hidden group cursor-pointer hover:border-primary/50 transition-colors">
              <div className="relative h-48 overflow-hidden bg-muted">
                <img src={property.image} alt={property.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="bg-background/90 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold rounded-md border border-border shadow-sm">
                    {property.type}
                  </span>
                  <span className={`px-2.5 py-1 text-xs font-semibold rounded-md backdrop-blur-sm border border-transparent shadow-sm ${property.status === 'Disponible' ? 'bg-green-500/90 text-white' : 'bg-orange-500/90 text-white'}`}>
                    {property.status}
                  </span>
                </div>
              </div>
              <CardContent className="p-5">
                <div className="text-xl font-bold mb-1 text-primary">${property.price.toLocaleString('es-MX')} MXN</div>
                <h3 className="font-medium text-foreground text-lg truncate mb-2">{property.title}</h3>
                <div className="flex items-center text-muted-foreground text-sm mb-4">
                  <MapPin size={14} className="mr-1 shrink-0" />
                  <span className="truncate">{property.location}</span>
                </div>
                
                <div className="grid grid-cols-3 gap-2 border-t border-border pt-4 mt-auto">
                  {property.bedrooms ? (
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">Recámaras</div>
                      <div className="font-semibold">{property.bedrooms}</div>
                    </div>
                  ) : <div></div>}
                  {property.bathrooms ? (
                    <div className="text-center border-l border-border">
                      <div className="text-xs text-muted-foreground">Baños</div>
                      <div className="font-semibold">{property.bathrooms}</div>
                    </div>
                  ) : <div></div>}
                  <div className="text-center border-l border-border">
                    <div className="text-xs text-muted-foreground">M²</div>
                    <div className="font-semibold">{property.area}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="rounded-md border border-border bg-card overflow-hidden shadow-sm animate-in fade-in duration-300">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-medium">Propiedad</th>
                  <th className="px-6 py-4 font-medium">Precio</th>
                  <th className="px-6 py-4 font-medium">Tipo</th>
                  <th className="px-6 py-4 font-medium text-right">Estatus</th>
                </tr>
              </thead>
              <tbody>
                {mockProperties.map(property => (
                  <tr key={property.id} className="border-b border-border hover:bg-muted/50 transition-colors cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground flex items-center gap-3">
                        <div className="w-10 h-10 rounded-md overflow-hidden shrink-0 hidden sm:block">
                           <img src={property.image} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div>{property.title}</div>
                          <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><MapPin size={12}/> {property.location}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-primary">${property.price.toLocaleString('es-MX')} MXN</td>
                    <td className="px-6 py-4">{property.type}</td>
                    <td className="px-6 py-4 text-right">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${property.status === 'Disponible' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'}`}>
                        {property.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
