'use client';

import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import { PricingSection } from '@/components/landing/Pricing';
import { Check } from 'lucide-react';

const comparison = [
  { feature: 'Dispositivos', maker: '3', pro: '100', enterprise: 'Ilimitado' },
  { feature: 'Dashboards', maker: '1', pro: 'Ilimitado', enterprise: 'Ilimitado' },
  { feature: 'Broker MQTT', maker: 'Compartilhado', pro: 'Dedicado', enterprise: 'Dedicado' },
  { feature: 'Histórico de dados', maker: '7 dias', pro: '1 ano', enterprise: 'Ilimitado' },
  { feature: 'Alertas inteligentes', maker: '—', pro: '✓', enterprise: '✓' },
  { feature: 'Automações', maker: '—', pro: '✓', enterprise: '✓' },
  { feature: 'API REST e WebSocket', maker: '—', pro: '✓', enterprise: '✓' },
  { feature: 'Webhooks', maker: '—', pro: '✓', enterprise: '✓' },
  { feature: 'Multiusuário', maker: '—', pro: '5 usuários', enterprise: 'Ilimitado' },
  { feature: 'RBAC', maker: '—', pro: 'Básico', enterprise: 'Avançado' },
  { feature: 'SSO', maker: '—', pro: '—', enterprise: '✓' },
  { feature: 'Logs de auditoria', maker: '—', pro: '30 dias', enterprise: 'Ilimitado' },
  { feature: 'Suporte', maker: 'Comunidade', pro: 'E-mail', enterprise: '24/7 prioritário' },
  { feature: 'CSM dedicado', maker: '—', pro: '—', enterprise: '✓' },
];

export default function PrecosPage() {
  return (
    <>
      <Navbar />
      <div className="pt-32 pb-20 bg-white min-h-screen">
        <div className="container-wide">
          <PricingSection
            heading="Escolha o plano ideal para sua frota"
            description="Comece grátis. Faça upgrade quando crescer. Sem taxas escondidas."
          />

          {/* Comparison table */}
          <div className="mt-20 max-w-5xl mx-auto" id="comparar">
            <h2 className="text-heading-2 text-center text-[#0a0a0f] mb-8">Comparação de recursos</h2>
            <div className="rounded-2xl border border-[#eff1f5] overflow-hidden bg-white">
              <div className="grid grid-cols-4 gap-4 px-6 py-4 border-b border-[#eff1f5] bg-[#fafbfc]">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9ca3af]">Recurso</div>
                <div className="text-[13px] font-medium text-[#0a0a0f] text-center">Maker</div>
                <div className="text-[13px] font-medium text-[#00b4a6] text-center">Pro</div>
                <div className="text-[13px] font-medium text-[#0a0a0f] text-center">Enterprise</div>
              </div>
              {comparison.map((row, i) => (
                <div key={row.feature} className={`grid grid-cols-4 gap-4 px-6 py-3.5 ${i % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'} border-b border-[#eff1f5] last:border-0`}>
                  <div className="text-[13px] font-medium text-[#0a0a0f]">{row.feature}</div>
                  <div className="text-[12.5px] text-[#6b7280] text-center">{row.maker}</div>
                  <div className="text-[12.5px] text-[#0a0a0f] font-medium text-center">{row.pro}</div>
                  <div className="text-[12.5px] text-[#0a0a0f] font-medium text-center">{row.enterprise}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
