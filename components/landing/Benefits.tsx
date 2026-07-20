'use client';

import { Gauge, ShieldCheck, Zap, Network, BarChart3, Workflow } from 'lucide-react';

const benefits = [
  { icon: Gauge, title: 'Monitoramento em tempo real', desc: 'Telemetria sub-segundo via MQTT e WebSockets. Veja cada sensor atualizar instantaneamente.', color: '#00b4a6', bg: '#e0f7f5' },
  { icon: ShieldCheck, title: 'Segurança empresarial', desc: 'Criptografia ponta a ponta, credenciais por dispositivo e controle de acesso granular por papel.', color: '#0066cc', bg: '#e0efff' },
  { icon: Zap, title: 'Automação instantânea', desc: 'Dispare atuadores, webhooks e alertas no momento em que as condições cruzam seus limites.', color: '#f59e0b', bg: '#fffbeb' },
  { icon: Network, title: 'Escala sem limites', desc: 'De um único Arduino a mais de 50.000 nós ESP32 — a plataforma cresce com sua frota.', color: '#00875a', bg: '#e3f5ed' },
  { icon: BarChart3, title: 'Análises históricas', desc: 'Cada ponto de dado é armazenado, consultável e exportável. Identifique tendências ao longo de meses.', color: '#f97316', bg: '#fff3e0' },
  { icon: Workflow, title: 'Fluxos sem código', desc: 'Construa automações visualmente. Encadeie condições, dispositivos e notificações sem programar.', color: '#8b5cf6', bg: '#f3effe' },
];

export default function Benefits() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <div className="max-w-2xl" data-anime="reveal">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00b4a6]">Por que nos escolher</span>
          <h2 className="text-display-lg mt-3 text-[#0a0a0f]">Feito para engenheiros que entregam hardware</h2>
          <p className="mt-4 text-[17px] text-[#4a5066] leading-[1.55]">Cada recurso é desenhado em torno da realidade de operar dispositivos IoT no campo — confiabilidade, latência e controle.</p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b, i) => (
            <div key={b.title} data-anime="reveal" data-anime-delay={(i % 3) * 80} className="group rounded-2xl border border-[#eff1f5] bg-white p-6 card-hover">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110" style={{ background: b.bg, color: b.color }}>
                <b.icon className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <h3 className="mt-5 text-[17px] font-medium tracking-tight text-[#0a0a0f]">{b.title}</h3>
              <p className="mt-2 text-[14.5px] leading-[1.55] text-[#6b7280]">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
