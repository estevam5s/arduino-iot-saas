'use client';
import { useState } from 'react';
import { useDashPageAnim } from '@/hooks/use-dash-page-anim';
import { actuators } from '@/lib/mock-data';
import { Power, Plus, RotateCw, Lightbulb, Droplets, Wind } from 'lucide-react';

const actuatorIcons: Record<string, any> = {
  'Relé': Power, 'PWM': Wind, 'Servo': RotateCw, 'Digital': Lightbulb,
};

export default function ActuatorsPage() {
  const ref = useDashPageAnim<HTMLDivElement>();
  const [states, setStates] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(actuators.map((a) => [a.id, a.state === 'ON' || a.state === '65%']))
  );
  const [pending, setPending] = useState<string | null>(null);

  const toggle = (id: string) => {
    setPending(id);
    setTimeout(() => {
      setStates((prev) => ({ ...prev, [id]: !prev[id] }));
      setPending(null);
    }, 600);
  };

  return (
    <div ref={ref} className="p-6 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div data-dash-anim className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">Atuadores</h1>
          <p className="mt-1 text-[14px] text-[#6b7280]">{actuators.length} atuadores · {Object.values(states).filter(Boolean).length} ativos</p>
        </div>
        <button className="btn-primary text-[13px] !py-2.5"><Plus className="w-4 h-4" />Adicionar atuador</button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {actuators.map((a) => {
          const Icon = actuatorIcons[a.type] || Power;
          const isOn = states[a.id];
          const isPending = pending === a.id;
          return (
            <div key={a.id} data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] p-5 card-hover">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${isOn ? 'bg-[#e0f7f5] text-[#00b4a6]' : 'bg-[#f7f8fa] text-[#9ca3af]'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[14px] font-medium text-[#0a0a0f]">{a.name}</div>
                    <div className="text-[10.5px] text-[#9ca3af]">{a.type} · {a.device}</div>
                  </div>
                </div>
                <button
                  onClick={() => toggle(a.id)}
                  disabled={isPending}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors ${isOn ? 'bg-[#00b4a6]' : 'bg-[#e4e7ed]'} ${isPending ? 'opacity-50' : ''}`}
                >
                  <div
                    className="w-5 h-5 rounded-full bg-white shadow-sm transition-transform"
                    style={{ transform: isOn ? 'translateX(20px)' : 'translateX(0)' }}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#eff1f5]">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${isPending ? 'bg-[#f59e0b] animate-pulse-dot' : isOn ? 'bg-[#10b981] animate-pulse-dot' : 'bg-[#9ca3af]'}`} />
                  <span className={`text-[12px] font-medium ${isPending ? 'text-[#f59e0b]' : isOn ? 'text-[#10b981]' : 'text-[#9ca3af]'}`}>
                    {isPending ? 'Enviando...' : isOn ? 'Ligado' : 'Desligado'}
                  </span>
                </div>
                <span className="text-[11px] text-[#9ca3af] font-mono">{a.id}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
