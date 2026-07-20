'use client';
import { useState } from 'react';
import { useDashPageAnim } from '@/hooks/use-dash-page-anim';
import { automations } from '@/lib/mock-data';
import { Zap, Plus, Clock, ArrowRight, Bell, Power, Droplets, Thermometer, AlertTriangle } from 'lucide-react';

const triggerIcons: Record<string, any> = {
  'temp': Thermometer, 'horário': Clock, 'consumo': Power, 'bateria': AlertTriangle,
};

export default function AutomationsPage() {
  const ref = useDashPageAnim<HTMLDivElement>();
  const [activeStates, setActiveStates] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(automations.map((a) => [a.id, a.active]))
  );

  const toggle = (id: string) => {
    setActiveStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div ref={ref} className="p-6 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div data-dash-anim className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">Automações</h1>
          <p className="mt-1 text-[14px] text-[#6b7280]">{automations.length} automações · {Object.values(activeStates).filter(Boolean).length} ativas</p>
        </div>
        <button className="btn-primary text-[13px] !py-2.5"><Plus className="w-4 h-4" />Criar automação</button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {automations.map((a) => {
          const isActive = activeStates[a.id];
          const triggerKey = Object.keys(triggerIcons).find((k) => a.trigger.toLowerCase().includes(k)) || 'temp';
          const TriggerIcon = triggerIcons[triggerKey];
          return (
            <div key={a.id} data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] p-5 card-hover">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${isActive ? 'bg-[#e0f7f5] text-[#00b4a6]' : 'bg-[#f7f8fa] text-[#9ca3af]'}`}>
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[14px] font-medium text-[#0a0a0f]">{a.name}</div>
                    <div className="text-[10.5px] text-[#9ca3af]">{a.id}</div>
                  </div>
                </div>
                <button
                  onClick={() => toggle(a.id)}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors ${isActive ? 'bg-[#00b4a6]' : 'bg-[#e4e7ed]'}`}
                >
                  <div className="w-5 h-5 rounded-full bg-white shadow-sm transition-transform" style={{ transform: isActive ? 'translateX(20px)' : 'translateX(0)' }} />
                </button>
              </div>

              <div className="space-y-2.5 text-[12.5px]">
                <div className="flex items-start gap-2">
                  <span className="font-semibold text-[#0a0a0f] bg-[#f7f8fa] px-1.5 py-0.5 rounded text-[10.5px] shrink-0">SE</span>
                  <div className="flex items-center gap-1.5 text-[#4a5066]">
                    <TriggerIcon className="w-3.5 h-3.5 text-[#6b7280]" />
                    {a.trigger}
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-semibold text-[#0a0a0f] bg-[#f7f8fa] px-1.5 py-0.5 rounded text-[10.5px] shrink-0">ENTÃO</span>
                  <div className="flex items-center gap-1.5 text-[#4a5066]">
                    <ArrowRight className="w-3 h-3 text-[#9ca3af]" />
                    {a.action}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#eff1f5] flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[11px] text-[#9ca3af]">
                  <Clock className="w-3 h-3" />
                  Executada {a.runs} vezes hoje
                </div>
                <span className={`text-[10.5px] font-medium px-2 py-0.5 rounded-full ${isActive ? 'bg-[#e3f5ed] text-[#00875a]' : 'bg-[#f7f8fa] text-[#9ca3af]'}`}>
                  {isActive ? 'Ativa' : 'Pausada'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
