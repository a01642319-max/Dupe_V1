import { Search, MapPin, Building2, Filter, Share2, MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';

const mockMarket = [
  { id: '1', title: 'Casa en Carretera Nacional', type: 'Casa', price: 6500000, commission: '3%', location: 'Monterrey, NL', agent: 'Carlos Ruiz', agency: 'Ruiz Inmobiliaria' },
  { id: '2', title: 'Departamento preventa Obispado', type: 'Departamento', price: 3200000, commission: '4%', location: 'Monterrey, NL', agent: 'Ana López', agency: 'Capital Flats' },
  { id: '3', title: 'Local Comercial', type: 'Local', price: 15000000, commission: '2.5%', location: 'San Pedro G.G., NL', agent: 'Miguel Soto', agency: 'Soto Premier' },
];

export default function MarketPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Bolsa Inmobiliaria</h2>
          <p className="text-muted-foreground">Comparte y encuentra propiedades con otros asesores</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-card p-4 rounded-lg border border-border shadow-sm">
        <div className="relative w-full sm:max-w-xl">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar por zona, tipo de propiedad o código..."
            className="w-full flex h-10 rounded-md border border-input bg-background/50 px-3 py-2 pl-9 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <select className="flex h-10 w-full sm:w-auto rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors">
            <option value="">Tipo de Operación</option>
            <option value="venta">Venta</option>
            <option value="renta">Renta</option>
          </select>
          <button className="inline-flex flex-1 sm:flex-none items-center justify-center rounded-md border border-input bg-background hover:bg-muted h-10 px-4 py-2 gap-2 text-sm font-medium transition-colors">
            <Filter size={16} />
            <span className="hidden sm:inline">Filtros Avanzados</span>
            <span className="sm:hidden">Filtros</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-2 fade-in duration-300">
        {mockMarket.map(item => (
          <Card key={item.id} className="overflow-hidden hover:border-primary/50 transition-colors cursor-pointer group">
            <CardContent className="p-0 flex flex-col h-full">
               <div className="h-48 bg-muted relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                  <div className="absolute top-3 left-3 flex gap-2 z-20">
                    <span className="bg-background/90 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold rounded-md border border-border shadow-sm">
                      {item.type}
                    </span>
                    <span className="bg-primary/90 text-primary-foreground backdrop-blur-sm px-2.5 py-1 text-xs font-semibold rounded-md shadow-sm">
                      Comisión: {item.commission}
                    </span>
                  </div>
               </div>
               <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xl font-bold mb-1 text-primary">${item.price.toLocaleString('es-MX')} MXN</div>
                  <h3 className="font-medium text-foreground text-lg truncate mb-2">{item.title}</h3>
                  <div className="flex items-center text-muted-foreground text-sm mb-4">
                    <MapPin size={14} className="mr-1 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>
                  
                  <div className="pt-4 mt-auto border-t border-border flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                        <Building2 size={14} className="text-muted-foreground" />
                      </div>
                      <div className="text-sm">
                         <p className="font-medium leading-none max-w-[120px] truncate">{item.agent}</p>
                         <p className="text-xs text-muted-foreground mt-1 max-w-[120px] truncate">{item.agency}</p>
                      </div>
                    </div>
                    <div className="flex gap-1 -mr-2">
                      <button className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors"><MessageSquare size={16} /></button>
                      <button className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors"><Share2 size={16} /></button>
                    </div>
                  </div>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
