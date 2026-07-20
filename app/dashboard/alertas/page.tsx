'use client';
import { useState } from 'react';
import { useDashPageAnim } from '@/hooks/use-dash-page-anim';
import { AlertTriangle, Bell, Check, X, Filter, Thermometer, Power, Activity, Zap } from 'lucide-react';

const initialAlerts = [
  { id: 1, t: 'Temperatura crítica', s: 'Estufa A — Sensor DS18B20', time: 'há 5 min', severity: 'critical', ack: false, icon: Thermometer },
  { id: 2, t: 'Dispositivo offline', s: 'Arduino-Uno-Portão', time: 'há 12 min', severity: 'error', ack: false, icon: Power },
  { id: 3, t: 'Consumo acima do limite', s: 'Quadro principal — 8,2 kW', time: 'há 28 min', severity: 'warning', ack: false, icon: Zap },
  { id: 4, t: 'Bomba 3 reparada', s: 'Sistema de irrigação', time: 'há 22 min', severity: 'success', ack: true, icon: Check },
  { id: 5, t: 'Sincronização completa', s: 'Painel solar — 24 dispositivos', time: 'há 1 h', severity: 'info', ack: true, icon: Activity },
  { id: 6, t: 'Bateria fraca', s: 'Sensor remoto #7 — 14%', time: 'há 2 h', severity: 'warning', ack: false, icon: AlertTriangle },
  { id: 7, t: 'CO₂ acima do normal', s: 'Estufa B — 580 ppm', time: 'há 3 h', severity: 'warning', ack: true, icon: Activity },
];

const severityStyles: Record<string, { c: string; bg: string; label: string }> = {
  critical: { c: '#ef4444', bg: '#fee2e2', label: 'Crítico' },
  error: { c: '#dc2626', bg: '#fee2e2', label: 'Erro' },
  warning: { c: '#f59e0b', bg: '#fffbeb', label: 'Aviso' },
  success: { c: '#10b981', bg: '#e3f5ed', label: 'Sucesso' },
  info: { c: '#0066cc', bg: '#e0efff', label: 'Info' },
};

export default function AlertsPage() {
  const ref = useDashPageAnim<HTMLDivElement>();
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filter, setFilter] = useState<'all' | 'active' | 'ack'>('all');

  const ack = (id: number) => setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, ack: true } : a));
  const dismiss = (id: number) => setAlerts((prev) => prev.filter((a) => a.id !== id));

  const filtered = alerts.filter((a) => filter === 'all' ? true : filter === 'active' ? !a.ack : a.ack);
  const activeCount = alerts.filter((a) => !a.ack).length;

  return (
    <div ref={ref} className="p-6 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div data-dash-anim className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">Alertas</h1>
          <p className="mt-1 text-[14px] text-[#6b7280]">{activeCount} alertas não reconhecidos · {alerts.length} total</p>
        </div>
        <div className="flex items-center gap-1.5">
          {(['all', 'active', 'ack'] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`text-[12px] font-medium px-3 py-1.5 rounded-lg transition-colors ${filter === f ? 'bg-[#0a0a0f] text-white' : 'bg-white border border-[#eff1f5] text-[#4a5066] hover:bg-[#fafbfc]'}`}>
              {f === 'all' ? 'Todos' : f === 'active' ? 'Ativos' : 'Reconhecidos'}
            </button>
          ))}
        </div>
      </div>

      <div data-dash-anim className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Críticos', value: alerts.filter((a) => a.severity === 'critical' && !a.ack).length, color: '#ef4444', bg: '#fee2e2' },
          { label: 'Erros', value: alerts.filter((a) => a.severity === 'error' && !a.ack).length, color: '#dc2626', bg: '#fee2e2' },
          { label: 'Avisos', value: alerts.filter((a) => a.severity === 'warning' && !a.ack).length, color: '#f59e0b', bg: '#fffbeb' },
          { label: 'Informações', value: alerts.filter((a) => a.severity === 'info' && !a.ack).length, color: '#0066cc', bg: '#e0efff' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl bg-white border border-[#eff1f5] p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: s.bg, color: s.color }}>
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[20px] font-medium tracking-tight text-[#0a0a0f]">{s.value}</div>
              <div className="text-[11px] text-[#9ca3af] font-medium">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] overflow-hidden">
        <div className="divide-y divide-[#eff1f5]">
          {filtered.map((a) => {
            const style = severityStyles[a.severity];
            return (
              <div key={a.id} className={`flex items-center gap-4 px-5 py-4 ${a.ack ? 'opacity-60' : ''} hover:bg-[#fafbfc] transition-colors`}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: style.bg, color: style.c }}>
                  <a.icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[13.5px] font-medium text-[#0a0a0f]">{a.t}</span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded" style={{ background: style.bg, color: style.c }}>{style.label}</span>
                  </div>
                  <div className="text-[11.5px] text-[#9ca3af] mt-0.5">{a.s}</div>
                </div>
                <span className="text-[11px] text-[#9ca3af] whitespace-nowrap">{a.time}</span>
                {!a.ack ? (
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => ack(a.id)} className="w-8 h-8 rounded-lg bg-[#e3f5ed] text-[#00875a] flex items-center justify-center hover:bg-[#c8e9d8] transition-colors" title="Reconhecer">
                      <Check className="w-4 h-4" />
                    </button>
                    <button onClick={() => dismiss(a.id)} className="w-8 h-8 rounded-lg bg-[#f7f8fa] text-[#9ca3af] flex items-center justify-center hover:bg-[#eff1f5] transition-colors" title="Descartar">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <span className="text-[10.5px] font-medium text-[#9ca3af] px-2 py-1 rounded bg-[#f7f8fa]">Reconhecido</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
