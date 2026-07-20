'use client';

import {
  Activity, Radio, Cpu, CircuitBoard, Webhook, Code2,
  History, Bell, Users, Shield, FileText, Zap,
} from 'lucide-react';

const features = [
  { icon: Activity, title: 'Dashboard em tempo real', desc: 'Transmissão ao vivo de sensores com atualizações sub-segundo via WebSockets.' },
  { icon: Radio, title: 'Broker MQTT', desc: 'MQTT gerenciado com TLS, QoS e permissões por tópico embutidas.' },
  { icon: Cpu, title: 'ESP32 nativo', desc: 'Suporte de primeira classe para ESP32, ESP8266 e ESP32-S3.' },
  { icon: CircuitBoard, title: 'Controle Arduino', desc: 'Acione pinos, relés e atuadores remotamente pelo dashboard.' },
  { icon: Zap, title: 'Automações', desc: 'Construtor visual de regras: quando X acontece, faça Y em qualquer dispositivo.' },
  { icon: Webhook, title: 'Webhooks', desc: 'Dispare webhooks de saída em qualquer evento para conectar sistemas externos.' },
  { icon: Code2, title: 'API REST e WebSocket', desc: 'Acesso programático a cada dispositivo, sensor e ponto histórico.' },
  { icon: History, title: 'Histórico de dados', desc: 'Armazenamento de séries temporais com agregações para consultas rápidas de longo prazo.' },
  { icon: Bell, title: 'Alertas inteligentes', desc: 'Alertas de limite, anomalia e indisponibilidade por e-mail, SMS e webhook.' },
  { icon: Users, title: 'Multiusuário', desc: 'Convide colegas com permissões por papel em cada projeto ou dispositivo.' },
  { icon: Shield, title: 'Permissões', desc: 'ACLs granulares: leitura, escrita, admin — com escopo por projeto e tag.' },
  { icon: FileText, title: 'Logs de auditoria', desc: 'Cada ação é registrada e exportável para conformidade e depuração.' },
];

export default function Features() {
  return (
    <section id="features" className="section-padding bg-[#fafbfc] border-y border-[#eff1f5]">
      <div className="container-wide">
        <div className="max-w-2xl" data-anime="reveal">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00b4a6]">Recursos da plataforma</span>
          <h2 className="text-display-lg mt-3 text-[#0a0a0f]">Tudo que você precisa para gerenciar uma frota</h2>
          <p className="mt-4 text-[17px] text-[#4a5066] leading-[1.55]">Do primeiro protótipo a milhares de dispositivos em produção — uma plataforma cobre monitoramento, controle, automação e análise.</p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#eff1f5] rounded-2xl overflow-hidden border border-[#eff1f5]">
          {features.map((f, i) => (
            <div key={f.title} data-anime="reveal" data-anime-delay={(i % 3) * 60} className="bg-white p-6 hover:bg-[#fafbfc] transition-colors group">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#f7f8fa] border border-[#eff1f5] flex items-center justify-center shrink-0 group-hover:border-[#00b4a6]/40 transition-colors">
                  <f.icon className="w-[18px] h-[18px] text-[#0a0a0f]" strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="text-[15px] font-medium tracking-tight text-[#0a0a0f]">{f.title}</h3>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-[#6b7280]">{f.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
