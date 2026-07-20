'use client';

import { ArrowRight, Cpu } from 'lucide-react';

export default function CTA() {
  return (
    <section id="cta" className="section-padding relative overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-grid-dark pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#00b4a6]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="container-wide relative">
        <div className="max-w-3xl mx-auto text-center" data-anime="reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm">
            <Cpu className="w-3.5 h-3.5 text-[#00b4a6]" />
            <span className="text-[12.5px] font-medium text-white/80">Comece em menos de 5 minutos</span>
          </div>
          <h2 className="text-hero mt-6 text-white">Publique seu produto IoT <span className="gradient-text-teal">esta semana</span></h2>
          <p className="mt-6 text-[17px] md:text-[18px] leading-[1.55] text-white/60 max-w-xl mx-auto">Conecte seu primeiro dispositivo grátis. Sem cartão de crédito, sem ligação de vendas. Hardware real, dashboards reais, rápido de verdade.</p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/login" className="btn-on-dark group">Começar grátis<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" /></a>
            <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white text-[14px] font-medium hover:bg-white/5 transition-colors">Falar com vendas</a>
          </div>
          <div className="mt-8 flex items-center justify-center gap-6 text-[12px] text-white/50">
            <span>Plano grátis para sempre</span><span className="w-1 h-1 rounded-full bg-white/30" /><span>Sem cartão de crédito</span><span className="w-1 h-1 rounded-full bg-white/30" /><span>Cancele quando quiser</span>
          </div>
        </div>
      </div>
    </section>
  );
}
