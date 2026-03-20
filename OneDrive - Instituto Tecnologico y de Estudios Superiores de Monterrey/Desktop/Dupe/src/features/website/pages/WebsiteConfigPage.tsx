import { useState } from 'react';
import { LayoutTemplate, FileText, Menu, Search, Settings, ExternalLink, Save, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';

export default function WebsiteConfigPage() {
  const [activeTab, setActiveTab] = useState<'design' | 'content' | 'menus' | 'seo' | 'config'>('design');

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Página Web</h2>
          <p className="text-muted-foreground">Configura y personaliza tu sitio web público</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="inline-flex items-center justify-center rounded-md border border-input text-sm font-medium bg-background hover:bg-muted h-10 px-4 py-2 transition-colors gap-2 flex-1 sm:flex-none">
            <Eye size={16} />
            <span className="hidden sm:inline">Preview</span>
          </button>
          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 gap-2 transition-colors flex-1 sm:flex-none">
            <ExternalLink size={16} />
            <span className="hidden sm:inline">Ver Sitio</span>
          </button>
        </div>
      </div>

      <div className="flex space-x-1 border-b border-border overflow-x-auto pb-[1px]">
        <button onClick={() => setActiveTab('design')} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'design' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}><LayoutTemplate size={16} /> Diseño</button>
        <button onClick={() => setActiveTab('content')} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'content' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}><FileText size={16} /> Contenido</button>
        <button onClick={() => setActiveTab('menus')} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'menus' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}><Menu size={16} /> Menús</button>
        <button onClick={() => setActiveTab('seo')} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'seo' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}><Search size={16} /> SEO</button>
        <button onClick={() => setActiveTab('config')} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'config' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}><Settings size={16} /> Configuración</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-2 fade-in duration-300">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-medium mb-4">{activeTab === 'design' ? 'Tema y Apariencia' : activeTab === 'content' ? 'Páginas y Textos' : activeTab === 'menus' ? 'Navegación' : activeTab === 'seo' ? 'Optimización de Búsqueda' : 'Ajustes Generales'}</h3>
              
              {activeTab === 'design' && (
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium leading-none mb-1.5 block">Color Primario</label>
                    <div className="flex gap-2">
                       <input type="color" className="h-10 w-10 p-1 border border-input rounded-md cursor-pointer bg-background" defaultValue="#0f172a" />
                       <input type="text" className="flex h-10 w-full max-w-xs rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors" defaultValue="#0f172a" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium leading-none mb-1.5 block">Logotipo</label>
                    <div className="border-2 border-dashed border-border rounded-md p-6 text-center bg-muted/30 hover:border-primary/50 transition-colors cursor-pointer">
                      <p className="text-sm text-foreground font-medium mb-1">Cargar Logotipo</p>
                      <p className="text-xs text-muted-foreground">Arrastra tu logo aquí (Recomendado: 250x80px PNG transparente)</p>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab !== 'design' && (
                <div className="py-12 text-center">
                  <p className="text-muted-foreground">Configuraciones de {activeTab} se agregarán aquí.</p>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-border flex justify-end">
                <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 gap-2 transition-colors">
                  <Save size={16} /> Guardar Cambios
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="col-span-1">
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <h3 className="text-lg font-medium mb-6">Vista Previa Móvil</h3>
              <div className="mx-auto border-[8px] border-border rounded-[2.5rem] w-[280px] h-[550px] relative overflow-hidden bg-background shadow-xl">
                 <div className="absolute top-0 w-full h-12 bg-card border-b border-border flex items-center justify-between px-4 z-10 shadow-sm">
                    <div className="w-16 h-3 bg-primary rounded-sm"></div>
                    <Menu size={16} className="text-foreground" />
                 </div>
                 <div className="mt-12 p-4 pt-6 h-full overflow-y-auto pb-8">
                    <div className="w-3/4 h-6 bg-primary/20 rounded-sm mb-4"></div>
                    <div className="w-2/4 h-3 bg-muted-foreground/20 rounded-sm mb-6"></div>
                    
                    <div className="w-full h-32 bg-muted rounded-md mb-4 flex items-center justify-center">
                       <span className="text-xs text-muted-foreground">Propiedad Destacada</span>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="w-full h-20 bg-muted/50 rounded-md"></div>
                      <div className="w-full h-20 bg-muted/50 rounded-md"></div>
                      <div className="w-full h-20 bg-muted/50 rounded-md"></div>
                    </div>
                 </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
