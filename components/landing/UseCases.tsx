'use client';

import { Sprout, Home, Factory, Sun, Bot, GraduationCap, FlaskConical, Wrench } from 'lucide-react';

const cases = [
  { icon: Sprout, title: 'Agricultura', desc: 'Monitore solo, clima e irrigação em estufas e campos.', color: '#00875a', bg: '#e3f5ed' },
  { icon: Home, title: 'Casa Inteligente', desc: 'Conecte luzes, fechaduras e sensores em um sistema único.', color: '#0066cc', bg: '#e0efff' },
  { icon: Factory, title: 'Indústria', desc: 'Acompanhe saúde de máquinas, OEE e manutenção preditiva.', color: '#f97316', bg: '#fff3e0' },
  { icon: Sun, title: 'Energia Solar', desc: 'Monitore produção de painéis, baterias e exportação à rede.', color: '#f59e0b', bg: '#fffbeb' },
  { icon: Bot, title: 'Robótica', desc: 'Coordene dados de sensores e controle de motores em frotas.', color: '#8b5cf6', bg: '#f3effe' },
  { icon: GraduationCap, title: 'Educação', desc: 'Ensine IoT, sistemas embarcados e dados com a plataforma real.', color: '#00b4a6', bg: '#e0f7f5' },
  { icon: FlaskConical, title: 'Laboratórios', desc: 'Registre condições ambientais e automatize experimentos.', color: '#ef4444', bg: '#fee2e2' },
  { icon: Wrench, title: 'Makers', desc: 'Dê vida a projetos com um plano gratuito e comunidade ativa.', color: '#6b7280', bg: '#f7f8fa' },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="section-padding">
      <div className="container-wide">
        <div className="max-w-2xl" data-anime="reveal">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00b4a6]">Casos de uso</span>
          <h2 className="text-display-lg mt-3 text-[#0a0a0f]">Da estufa ao chão de fábrica</h2>
          <p className="mt-4 text-[17px] text-[#4a5066] leading-[1.55]">Engenheiros de todas as indústrias usam a plataforma para entregar produtos conectados e confiáveis.</p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cases.map((c, i) => (
            <div key={c.title} data-anime="reveal" data-anime-delay={(i % 4) * 70} className="group rounded-2xl border border-[#eff1f5] bg-white p-6 card-hover">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:-rotate-3" style={{ background: c.bg, color: c.color }}>
                <c.icon className="w-5.5 h-5.5" strokeWidth={1.9} />
              </div>
              <h3 className="mt-5 text-[16px] font-medium tracking-tight text-[#0a0a0f]">{c.title}</h3>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-[#6b7280]">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
