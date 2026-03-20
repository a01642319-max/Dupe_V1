import { CreditCard, Download, FileText, Plus, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';

const mockInvoices = [
  { id: 'INV-2024-001', date: '01 Mar 2024', amount: 999, status: 'paid', description: 'Plan Pro - Suscripción Mensual' },
  { id: 'INV-2024-002', date: '01 Feb 2024', amount: 999, status: 'paid', description: 'Plan Pro - Suscripción Mensual' },
  { id: 'INV-2024-003', date: '01 Ene 2024', amount: 999, status: 'paid', description: 'Plan Pro - Suscripción Mensual' },
];

export default function BillingPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Facturación y Pagos</h2>
          <p className="text-muted-foreground">Administra tu suscripción, métodos de pago y facturas</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold mb-1">Plan Actual: <span className="text-primary">Pro</span></h3>
                  <p className="text-sm text-muted-foreground">Tu plan se renovará automáticamente el 01 de Abril de 2024</p>
                </div>
                <div className="text-right flex flex-col items-end">
                  <div className="text-3xl font-bold text-foreground">$999 <span className="text-sm text-muted-foreground font-normal">MXN / mes</span></div>
                </div>
              </div>
              
              <div className="w-full bg-muted/50 overflow-hidden rounded-full h-2 mb-2 mt-8">
                <div className="bg-primary h-2 rounded-full transition-all duration-1000" style={{ width: '45%' }}></div>
              </div>
              <p className="text-xs text-muted-foreground mb-6 font-medium">45 de 100 propiedades utilizadas</p>

              <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-border">
                <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 py-2 transition-colors">
                  Cambiar Plan
                </button>
                <button className="inline-flex items-center justify-center rounded-md border border-input text-sm font-medium bg-background hover:bg-muted h-10 px-6 py-2 transition-colors text-destructive hover:text-destructive hover:bg-destructive/10">
                  Cancelar Suscripción
                </button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <div className="p-6 border-b border-border flex justify-between items-center bg-muted/20">
                <h3 className="text-lg font-bold">Historial de Facturas</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left whitespace-nowrap">
                  <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                    <tr>
                      <th className="px-6 py-4 font-medium">Factura</th>
                      <th className="px-6 py-4 font-medium">Fecha</th>
                      <th className="px-6 py-4 font-medium">Monto</th>
                      <th className="px-6 py-4 font-medium">Estatus</th>
                      <th className="px-6 py-4 font-medium text-right">Descargar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockInvoices.map(invoice => (
                      <tr key={invoice.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-medium text-foreground">{invoice.id}</div>
                          <div className="text-xs text-muted-foreground mt-0.5">{invoice.description}</div>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{invoice.date}</td>
                        <td className="px-6 py-4 font-semibold">${invoice.amount.toLocaleString()} MXN</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center rounded-full bg-green-500/10 px-2.5 py-0.5 text-xs font-semibold text-green-500">
                            Pagada
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors"><Download size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><CreditCard size={18} className="text-primary"/> Método de Pago</h3>
              <div className="border border-border bg-background rounded-lg p-4 mb-4 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-muted rounded flex items-center justify-center text-[10px] font-black tracking-widest border border-border text-foreground">VISA</div>
                  <div>
                    <p className="font-semibold text-sm tracking-widest">•••• 4242</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Expira 12/25</p>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-wider bg-primary/10 px-2 py-1 rounded-full text-primary font-bold">Principal</span>
              </div>
              <button className="w-full inline-flex items-center justify-center rounded-md border border-input text-sm font-medium bg-background hover:bg-muted h-10 px-4 py-2 transition-colors gap-2 text-primary border-primary/20 hover:border-primary/50">
                <Plus size={16} /> Añadir Tarjeta
              </button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><FileText size={18} className="text-primary" /> Datos de Facturación</h3>
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-1">Razón Social</p>
                  <p className="font-medium text-sm">Inmobiliaria Propiedades S.A. de C.V.</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-1">RFC</p>
                  <p className="font-medium text-sm tracking-wide">IPR010101AAA</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-1">Uso de CFDI</p>
                  <p className="font-medium text-sm">G03 - Gastos en general</p>
                </div>
              </div>
              <button className="w-full inline-flex items-center justify-center rounded-md border border-input text-sm font-medium bg-background hover:bg-muted h-10 px-4 py-2 transition-colors">
                Editar Datos Fiscales
              </button>
            </CardContent>
          </Card>

          <div className="bg-muted/50 rounded-lg p-4 flex items-start gap-3 border border-border">
            <AlertCircle size={16} className="text-muted-foreground shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">Todos los cobros se realizan de forma segura y están encriptados con AES-256. No almacenamos los datos completos de tu tarjeta.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
