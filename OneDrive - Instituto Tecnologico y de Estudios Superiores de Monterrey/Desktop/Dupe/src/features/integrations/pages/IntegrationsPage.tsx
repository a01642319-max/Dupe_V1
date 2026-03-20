import { Globe, ArrowRight, CheckCircle2, RefreshCw } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';

const mockPortals = [
  { id: '1', name: 'Inmuebles24', status: 'connected', lastSync: 'Hace 2 horas', logo: 'I24' },
  { id: '2', name: 'Vivanuncios', status: 'connected', lastSync: 'Hace 5 horas', logo: 'VIV' },
  { id: '3', name: 'Propiedades.com', status: 'disconnected', lastSync: null, logo: 'PRO' },
  { id: '4', name: 'Mercado Libre', status: 'disconnected', lastSync: null, logo: 'MEL' },
];

export default function IntegrationsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Portales Inmobiliarios</h2>
          <p className="text-muted-foreground">Sincroniza tus propiedades automáticamente con los portales</p>
        </div>
        <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 gap-2 transition-colors">
          <RefreshCw size={16} />
          <span>Sincronizar Todo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in slide-in-from-bottom-2 fade-in duration-300 pt-4">
        {mockPortals.map(portal => (
          <Card key={portal.id} className={`overflow-hidden transition-all ${portal.status === 'connected' ? 'border-primary/50 shadow-sm' : ''}`}>
             <CardContent className="p-6">
                <div className="flex justify-between items-start mb-6">
                   <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center text-xl font-black text-muted-foreground shadow-sm">
                      {portal.logo}
                   </div>
                   {portal.status === 'connected' ? (
                     <span className="flex items-center gap-1 text-xs font-semibold text-green-500 bg-green-500/10 px-2.5 py-1 rounded-full">
                       <CheckCircle2 size={12} /> Conectado
                     </span>
                   ) : (
                     <span className="text-xs font-semibold text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                       Desconectado
                     </span>
                   )}
                </div>
                
                <h3 className="text-lg font-bold mb-1">{portal.name}</h3>
                <p className="text-xs text-muted-foreground mb-6 h-4">
                  {portal.status === 'connected' ? `Última sincronización: ${portal.lastSync}` : 'Requiere cuenta externa'}
                </p>
                
                <button className={`w-full flex justify-center items-center gap-2 h-10 rounded-md text-sm font-medium transition-colors ${portal.status === 'connected' ? 'border border-input bg-background hover:bg-muted text-foreground' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}>
                   {portal.status === 'connected' ? 'Configurar' : 'Conectar'}
                   {portal.status !== 'connected' && <ArrowRight size={16} />}
                </button>
             </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="rounded-xl border border-border bg-card p-8 text-center mt-8 max-w-3xl mx-auto shadow-sm">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
          <Globe size={32} />
        </div>
        <h3 className="text-xl font-bold mb-2">¿Falta algún portal en tu región?</h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto text-sm">Constantemente agregamos nuevas integraciones. Si utilizas un portal que no está en la lista, háznoslo saber.</p>
        <button className="inline-flex items-center justify-center rounded-md border border-input text-sm font-medium bg-background hover:bg-muted h-10 px-4 py-2 transition-colors">
          Solicitar Integración
        </button>
      </div>
    </div>
  );
}
