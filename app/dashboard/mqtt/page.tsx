'use client';
import { useState } from 'react';
import { useDashPageAnim } from '@/hooks/use-dash-page-anim';
import { Radio, Plus, Search, Activity, Wifi, Server } from 'lucide-react';

const topics = [
  { topic: 'sensores/zona-a/temperatura', qos: 1, messages: 48234, rate: '12/s', retained: false },
  { topic: 'sensores/zona-a/umidade', qos: 1, messages: 48228, rate: '12/s', retained: false },
  { topic: 'sensores/zona-a/co2', qos: 1, messages: 48230, rate: '12/s', retained: false },
  { topic: 'atuadores/bomba/3', qos: 2, messages: 1247, rate: '0.1/s', retained: true },
  { topic: 'atuadores/ventilador/1', qos: 2, messages: 892, rate: '0.05/s', retained: true },
  { topic: 'status/dispositivos/+/online', qos: 1, messages: 384, rate: '0.01/s', retained: true },
  { topic: 'telemetria/solar/potencia', qos: 0, messages: 28934, rate: '8/s', retained: false },
  { topic: 'alertas/criticos', qos: 2, messages: 38, rate: '0.001/s', retained: true },
];

export default function MqttPage() {
  const ref = useDashPageAnim<HTMLDivElement>();
  const [query, setQuery] = useState('');

  const filtered = topics.filter((t) => t.topic.toLowerCase().includes(query.toLowerCase()));

  return (
    <div ref={ref} className="p-6 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div data-dash-anim className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">MQTT Broker</h1>
          <p className="mt-1 text-[14px] text-[#6b7280]">Broker dedicado · 8 tópicos ativos · 176.294 mensagens hoje</p>
        </div>
        <button className="btn-primary text-[13px] !py-2.5"><Plus className="w-4 h-4" />Novo tópico</button>
      </div>

      <div data-dash-anim className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Broker', value: 'Online', icon: Server, color: '#10b981', bg: '#e3f5ed' },
          { label: 'Clientes', value: '248', icon: Wifi, color: '#0066cc', bg: '#e0efff' },
          { label: 'Tópicos', value: String(topics.length), icon: Radio, color: '#00b4a6', bg: '#e0f7f5' },
          { label: 'Mensagens/s', value: '44', icon: Activity, color: '#f59e0b', bg: '#fffbeb' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl bg-white border border-[#eff1f5] p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: s.bg, color: s.color }}>
              <s.icon className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[20px] font-medium tracking-tight text-[#0a0a0f]">{s.value}</div>
              <div className="text-[11px] text-[#9ca3af] font-medium">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div data-dash-anim className="rounded-xl bg-[#0a0a0f] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] uppercase tracking-wider text-white/40 font-semibold">Endpoint</div>
          <code className="text-[13px] font-mono text-white/90">mqtts://broker.arduino-iot.io:8883</code>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#e3f5ed] text-[#00875a]">TLS ativo</span>
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#e0f7f5] text-[#00b4a6]">QoS 0-2</span>
        </div>
      </div>

      <div data-dash-anim className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar tópicos..."
          className="w-full h-9 pl-9 pr-4 rounded-lg bg-white border border-[#eff1f5] text-[13px] focus:border-[#c8cdd8] focus:outline-none transition-colors"
        />
      </div>

      <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] overflow-hidden">
        <div className="grid grid-cols-[2fr_60px_1fr_80px_80px] gap-4 px-6 py-3 border-b border-[#eff1f5] text-[10.5px] font-semibold uppercase tracking-wider text-[#9ca3af]">
          <div>Tópico</div><div>QoS</div><div>Mensagens</div><div>Taxa</div><div>Retido</div>
        </div>
        {filtered.map((t) => (
          <div key={t.topic} className="grid grid-cols-[2fr_60px_1fr_80px_80px] gap-4 px-6 py-3.5 border-b border-[#eff1f5] last:border-0 hover:bg-[#fafbfc] transition-colors items-center">
            <code className="text-[12px] font-mono text-[#0a0a0f] truncate">{t.topic}</code>
            <span className="text-[11px] font-mono font-medium text-[#4a5066]">{t.qos}</span>
            <span className="text-[12.5px] text-[#4a5066]">{t.messages.toLocaleString('pt-BR')}</span>
            <span className="text-[12px] font-medium text-[#00b4a6]">{t.rate}</span>
            <span className={`text-[11px] font-medium ${t.retained ? 'text-[#0066cc]' : 'text-[#9ca3af]'}`}>{t.retained ? 'Sim' : 'Não'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
