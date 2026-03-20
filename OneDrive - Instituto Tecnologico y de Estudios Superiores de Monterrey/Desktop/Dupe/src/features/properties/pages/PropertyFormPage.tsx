import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Save, ArrowLeft, MapPin, ImagePlus } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix leaflet default icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
const DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const propertySchema = z.object({
  title: z.string().min(5, 'El título debe tener al menos 5 caracteres'),
  description: z.string().min(20, 'La descripción debe tener al menos 20 caracteres'),
  price: z.number().min(1, 'Agrega un precio válido'),
  type: z.enum(['house', 'apartment', 'commercial', 'land']),
  status: z.enum(['available', 'reserved', 'sold']),
  bedrooms: z.number().optional().or(z.nan()),
  bathrooms: z.number().optional().or(z.nan()),
  area: z.number().min(1, 'El área es requerida'),
  address: z.string().min(5, 'La dirección es requerida'),
});

type PropertyFormValues = z.infer<typeof propertySchema>;

function LocationMarker({ position, setPosition }: { position: L.LatLng | null, setPosition: (p: L.LatLng) => void }) {
  useMapEvents({
    click(e: L.LeafletMouseEvent) {
      setPosition(e.latlng);
    },
  });

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

export default function PropertyFormPage() {
  const navigate = useNavigate();
  const [position, setPosition] = useState<L.LatLng | null>(new L.LatLng(25.6866, -100.3161)); // Monterrey default
  
  const { register, handleSubmit, formState: { errors } } = useForm<PropertyFormValues>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      type: 'house',
      status: 'available',
      price: 0,
      area: 0,
    }
  });

  const onSubmit = (data: PropertyFormValues) => {
    console.log("Form data:", { ...data, location: position });
    // Navigate back to properties or to new detail
    navigate('/properties');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sticky top-0 bg-background/80 backdrop-blur z-50 py-4 border-b border-border">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/properties')} className="p-2 rounded-md hover:bg-muted text-muted-foreground transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Agregar Propiedad</h2>
            <p className="text-sm text-muted-foreground hidden sm:block">Ingresa los detalles para publicar en tu inventario</p>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button onClick={() => navigate('/properties')} className="inline-flex items-center justify-center rounded-md border border-input text-sm font-medium bg-background hover:bg-muted h-10 px-4 py-2 transition-colors flex-1 sm:flex-none">
            Cancelar
          </button>
          <button onClick={() => document.getElementById('property-form')?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }))} className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 gap-2 transition-colors flex-1 sm:flex-none">
            <Save size={16} />
            <span className="hidden sm:inline">Guardar Propiedad</span>
            <span className="sm:hidden">Guardar</span>
          </button>
        </div>
      </div>

      <form id="property-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm space-y-4 transition-all hover:border-border/80">
              <h3 className="text-lg font-medium">Información General</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium leading-none mb-1.5 block">Título de la propiedad</label>
                  <input {...register('title')} type="text" placeholder="Ej. Casa en preventa en San Pedro" className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:bg-background transition-colors" />
                  {errors.title && <p className="text-xs text-destructive mt-1">{errors.title.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium leading-none mb-1.5 block">Descripción detallada</label>
                  <textarea {...register('description')} rows={5} placeholder="Describe las características principales..." className="flex w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:bg-background transition-colors resize-none" />
                  {errors.description && <p className="text-xs text-destructive mt-1">{errors.description.message}</p>}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium leading-none mb-1.5 block">Tipo de Inmueble</label>
                    <select {...register('type')} className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors">
                      <option value="house">Casa</option>
                      <option value="apartment">Departamento</option>
                      <option value="commercial">Local Comercial</option>
                      <option value="land">Terreno</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium leading-none mb-1.5 block">Estatus</label>
                    <select {...register('status')} className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors">
                      <option value="available">Disponible</option>
                      <option value="reserved">Reservada</option>
                      <option value="sold">Vendida</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-6 shadow-sm space-y-4 transition-all hover:border-border/80">
              <h3 className="text-lg font-medium">Ubicación y Mapa</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium leading-none mb-1.5 block">Dirección completa</label>
                  <input {...register('address')} type="text" placeholder="Calle, Número, Colonia, Ciudad, Estado, CP" className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:bg-background transition-colors" />
                  {errors.address && <p className="text-xs text-destructive mt-1">{errors.address.message}</p>}
                </div>
                <div className="rounded-md border border-border overflow-hidden h-[350px] bg-muted relative z-0">
                  <MapContainer center={[25.6866, -100.3161]} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' />
                    <LocationMarker position={position} setPosition={setPosition} />
                  </MapContainer>
                  <div className="absolute top-2 right-2 z-[1000] bg-background/90 backdrop-blur text-xs px-2.5 py-1.5 rounded-md shadow-sm border border-border text-foreground flex items-center gap-1.5 font-medium">
                    <MapPin size={14} className="text-primary"/> Haz clic para fijar la ubicación
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm space-y-4 transition-all hover:border-border/80">
              <h3 className="text-lg font-medium">Precio y Medidas</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium leading-none mb-1.5 block">Precio (MXN)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                    <input {...register('price', { valueAsNumber: true })} type="number" className="flex h-10 w-full pl-7 rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:bg-background transition-colors" />
                  </div>
                  {errors.price && <p className="text-xs text-destructive mt-1">{errors.price.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium leading-none mb-1.5 block">Área total (m²)</label>
                  <input {...register('area', { valueAsNumber: true })} type="number" className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:bg-background transition-colors" />
                  {errors.area && <p className="text-xs text-destructive mt-1">{errors.area.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className="text-sm font-medium leading-none mb-1.5 block">Recámaras</label>
                    <input {...register('bedrooms', { valueAsNumber: true })} type="number" className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:bg-background transition-colors" />
                  </div>
                  <div>
                    <label className="text-sm font-medium leading-none mb-1.5 block">Baños</label>
                    <input {...register('bathrooms', { valueAsNumber: true })} type="number" step="0.5" className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:bg-background transition-colors" />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-6 shadow-sm space-y-4 transition-all hover:border-border/80">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Galería</h3>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">0/15</span>
              </div>
              <div className="border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors rounded-lg p-10 text-center bg-muted/30 cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center mx-auto mb-3 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">
                  <ImagePlus size={20} className="text-muted-foreground group-hover:text-current" />
                </div>
                <p className="text-sm font-medium text-foreground mb-1">Cargar imágenes</p>
                <p className="text-xs text-muted-foreground">Arrastra tus fotos o haz clic para subir</p>
                <p className="text-[10px] text-muted-foreground mt-4 uppercase tracking-wider font-medium">JPG, PNG, WEBP, Máx 5MB</p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
