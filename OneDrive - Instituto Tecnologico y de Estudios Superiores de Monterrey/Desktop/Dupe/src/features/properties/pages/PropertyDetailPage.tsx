import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Share2, Heart, Bed, Bath, Maximize, Phone, Mail, FileText, CheckCircle2, Grid } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockEstimations = [
  { name: 'Ene 2023', value: 4200000 },
  { name: 'Abr 2023', value: 4350000 },
  { name: 'Jul 2023', value: 4420000 },
  { name: 'Oct 2023', value: 4480000 },
  { name: 'Ene 2024', value: 4500000 },
];

export default function PropertyDetailPage() {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-7xl mx-auto pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <button onClick={() => navigate('/properties')} className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={16} /> Volver al inventario
        </button>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button className="inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-muted h-9 px-3 gap-2 text-sm font-medium transition-colors flex-1 sm:flex-none">
            <Share2 size={16} /> Compartir
          </button>
          <button onClick={() => setIsFavorite(!isFavorite)} className={`inline-flex items-center justify-center rounded-md border border-input h-9 px-3 gap-2 text-sm font-medium transition-colors flex-1 sm:flex-none ${isFavorite ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100 dark:bg-red-950/50 dark:border-red-900' : 'bg-background hover:bg-muted'}`}>
            <Heart size={16} className={isFavorite ? 'fill-current' : ''} /> Guardar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-3 rounded-lg overflow-hidden h-[400px] bg-muted relative group">
          <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80" alt="Property" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-md text-sm font-bold shadow-sm backdrop-blur-sm">
            Disponible
          </div>
          <button className="absolute bottom-4 right-4 bg-background/80 hover:bg-background text-foreground backdrop-blur-sm px-4 py-2 rounded-md font-medium text-sm flex items-center gap-2 transition-colors border border-border">
            <Grid size={16} /> Ver 12 fotos
          </button>
        </div>
        <div className="hidden md:flex flex-col gap-4">
          <div className="flex-1 rounded-lg overflow-hidden bg-muted">
             <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=400&q=80" alt="Interior" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 rounded-lg overflow-hidden bg-muted">
             <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80" alt="Kitchen" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="col-span-1 lg:col-span-2 space-y-8">
          <div>
            <div className="flex items-center gap-2 text-primary text-sm font-semibold mb-2">
              <span>Casa en Venta</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Casa estilo minimalista en Valle Alto</h1>
            <p className="text-muted-foreground flex items-center gap-1.5 text-lg">
              <MapPin size={18} /> Monterrey, Nuevo León, México
            </p>
          </div>

          <div className="flex flex-wrap gap-6 py-6 border-y border-border">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Bed size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-sm text-muted-foreground">Recámaras</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Bath size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">2.5</p>
                <p className="text-sm text-muted-foreground">Baños</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Maximize size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">250 <span className="text-lg font-normal">m²</span></p>
                <p className="text-sm text-muted-foreground">Construcción</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Descripción</h3>
            <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground">
              <p className="mb-4">Hermosa residencia de diseño minimalista ubicada en una de las zonas más exclusivas de la ciudad. Cuenta con acabados de lujo, pisos de mármol y carpintería de encino.</p>
              <p className="mb-4">La planta baja ofrece un concepto de espacio abierto que integra sala, comedor y cocina equipada con isla de cuarzo, más una terraza techada ideal para reuniones sociales o familiares con amplio jardín.</p>
              <p>En planta alta se encuentra una estancia familiar y tres recámaras, cada una con su baño completo y vestidor. La principal destaca por su gran amplitud y balcón privado.</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Características principales</h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4">
              {['Cocina equipada', 'Jardín amplio', 'Cochera doble', 'Seguridad 24/7', 'Casa Club', 'Acabados de lujo'].map(feat => (
                <li key={feat} className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle2 size={16} className="text-primary" /> {feat}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4">
            <h3 className="text-xl font-bold mb-4">Estimación de Valor</h3>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-4">Crecimiento de plusvalía en el último año: <span className="text-green-500 font-semibold">+7.1%</span></p>
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockEstimations}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 100000', 'dataMax + 100000']} tickFormatter={(value) => `$${value/1000000}M`} />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }} formatter={(value: any) => [`$${value.toLocaleString()}`, 'Valor Estimado']} />
                      <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="col-span-1 space-y-6">
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground font-medium mb-1">Precio de venta</p>
              <p className="text-3xl font-bold text-primary mb-6">$4,500,000 <span className="text-lg text-muted-foreground font-normal">MXN</span></p>
              
              <div className="space-y-4">
                <button className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md h-12 font-medium transition-colors">
                  <Phone size={18} /> Contactar Asesor
                </button>
                <button className="w-full flex items-center justify-center gap-2 border border-input bg-background hover:bg-muted rounded-md h-12 font-medium transition-colors">
                  <FileText size={18} /> Generar Ficha PDF
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <h4 className="font-semibold mb-4">Agente Responsable</h4>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-muted overflow-hidden">
                    <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Agent" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Roberto Martínez</p>
                    <p className="text-sm text-muted-foreground">Asesor Inmobiliario</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 flex justify-center py-2 bg-muted/50 hover:bg-muted rounded-md text-foreground transition-colors"><Mail size={16} /></button>
                  <button className="flex-1 flex justify-center py-2 bg-muted/50 hover:bg-muted rounded-md text-foreground transition-colors"><Phone size={16} /></button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
