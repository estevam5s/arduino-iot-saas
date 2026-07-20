'use client';

import { Plug, Settings, Activity, Rocket } from 'lucide-react';

const steps = [
  { n: '01', icon: Plug, title: 'Conecte seus dispositivos', desc: 'Grave o agente leve no seu Arduino ou ESP32, ou conecte via MQTT. A descoberta automática traz sensores e atuadores online em segundos.' },
  { n: '02', icon: Settings, title: 'Configure e organize', desc: 'Agrupe dispositivos em projetos, etiquete sensores e defina limites. Construa dashboards personalizados arrastando widgets.' },
  { n: '03', icon: Activity, title: 'Monitore em tempo real', desc: 'Acompanhe a telemetria ao vivo via WebSockets. Defina alertas e automações que reagem no instante em que as condições mudam.' },
  { n: '04', icon: Rocket, title: 'Escale e automatize', desc: 'Convide sua equipe, atribua papéis e cresça de um dispositivo para milhares. Use a API e webhooks para integrar com tudo.' },
];

export default function HowItWorks() {
  return (
    <section className="section-padding bg-[#fafbfc] border-y border-[#eff1f5]">
      <div className="container-wide">
        <div className="max-w-2xl" data-anime="reveal">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00b4a6]">Como funciona</span>
          <h2 className="text-display-lg mt-3 text-[#0a0a0f]">Da protoboard à produção em quatro passos</h2>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <div key={s.n} data-anime="reveal" data-anime-delay={i * 100} className="relative rounded-2xl border border-[#eff1f5] bg-white p-6 card-hover">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#0a0a0f] flex items-center justify-center"><s.icon className="w-5 h-5 text-[#00b4a6]" strokeWidth={1.8} /></div>
                <span className="text-[13px] font-medium text-[#c8cdd8] tracking-wider">{s.n}</span>
              </div>
              <h3 className="mt-5 text-[16px] font-medium tracking-tight text-[#0a0a0f]">{s.title}</h3>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-[#6b7280]">{s.desc}</p>
              {i < steps.length - 1 && <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-[#e4e7ed]" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
