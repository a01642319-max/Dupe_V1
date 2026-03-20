import { Check } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';

const plans = [
  {
    name: 'Básico',
    price: 499,
    description: 'Perfecto para asesores independientes comenzando.',
    features: ['Hasta 20 propiedades', '1 Usuario', 'Soporte por email', 'Estadísticas básicas', '1 Portal gratuito'],
    current: false,
    recommended: false,
  },
  {
    name: 'Pro',
    price: 999,
    description: 'Para agencias pequeñas y profesionales establecidos.',
    features: ['Hasta 100 propiedades', '3 Usuarios', 'Soporte prioritario', 'Estadísticas avanzadas', 'Integración con 5 portales', 'Página web personalizada', 'CRM de interesados completo'],
    current: true,
    recommended: true,
  },
  {
    name: 'Corp',
    price: 2499,
    description: 'Para grandes inmobiliarias con múltiples sucursales.',
    features: ['Propiedades ilimitadas', 'Usuarios ilimitados', 'Soporte 24/7', 'API de integración', 'Todos los portales', 'Múltiples páginas web', 'Marca blanca', 'Roles y permisos personalizados'],
    current: false,
    recommended: false,
  }
];

export default function PlansPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="text-center max-w-2xl mx-auto mb-10 mt-6 lg:mt-10">
        <h2 className="text-4xl font-extrabold tracking-tight mb-4 text-foreground">Planes y Precios</h2>
        <p className="text-lg text-muted-foreground ml-auto mr-auto max-w-lg leading-relaxed">Elige el plan que mejor se adapte al tamaño de tu inmobiliaria. Puedes cambiar de plan en cualquier momento.</p>
        
        <div className="mt-8 flex justify-center">
          <div className="bg-muted p-1.5 rounded-lg inline-flex shadow-inner border border-border">
            <button className="px-6 py-2 rounded-md bg-background shadow text-sm font-semibold transition-all">Mensual</button>
            <button className="px-6 py-2 text-muted-foreground hover:text-foreground text-sm font-medium transition-all">Anual <span className="text-green-500 ml-1 font-bold">-20%</span></button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start pb-8">
        {plans.map((plan) => (
          <Card key={plan.name} className={`relative overflow-visible transition-all duration-300 hover:shadow-xl ${plan.recommended ? 'border-primary shadow-lg md:-mt-4 md:mb-4 scale-100 md:scale-105 z-10 bg-card' : 'border-border bg-card/50 hover:bg-card'}`}>
            {plan.recommended && (
              <div className="absolute -top-4 left-0 right-0 flex justify-center z-20">
                 <span className="bg-primary text-primary-foreground text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-md">
                   Más Popular
                 </span>
              </div>
            )}
            <CardContent className={`p-8 ${plan.recommended ? 'pt-10' : ''}`}>
              <h3 className={`text-2xl font-black mb-2 ${plan.recommended ? 'text-primary' : 'text-foreground'}`}>{plan.name}</h3>
              <p className="text-sm text-muted-foreground mb-6 h-10 leading-relaxed">{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-5xl font-extrabold tracking-tight">${plan.price}</span>
                <span className="text-muted-foreground font-semibold"> / mes</span>
                <div className="text-xs text-muted-foreground mt-2 font-medium">Precios en MXN, no incluye IVA.</div>
              </div>

              <button className={`w-full mb-8 h-12 rounded-lg font-bold text-sm transition-all flex items-center justify-center ${plan.current ? 'bg-muted text-muted-foreground cursor-default border border-border' : plan.recommended ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-xl hover:-translate-y-0.5' : 'border-2 border-input bg-transparent hover:bg-muted text-foreground'}`}>
                {plan.current ? 'Plan Actual' : 'Seleccionar Plan'}
              </button>

              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Incluye:</p>
                {plan.features.map(feature => (
                  <div key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} className="text-primary font-black" />
                    </div>
                    <span className="text-sm text-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
