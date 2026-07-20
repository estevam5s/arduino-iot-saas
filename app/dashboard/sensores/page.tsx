'use client';
import { useState, useEffect } from 'react';
import { useDashPageAnim } from '@/hooks/use-dash-page-anim';
import { sensors } from '@/lib/mock-data';
import { Gauge, Plus, Thermometer, Droplets, Zap, Activity, Search } from 'lucide-react';

const sensorIcons: Record<string, any> = {
  'DS18B20': Thermometer, 'DHT22': Droplets, 'MQ-135': Activity,
  'BMP280': Gauge, 'ACS712': Zap, 'HC-SR04': Droplets, 'SW-420': Activity, 'LDR': Gauge,
};

function Sparkline({ color }: { color: string }) {
  const [points, setPoints] = useState<number[]>(() =>
    Array.from({ length: 20 }, () => 30 + Math.random() * 40)
  );

  useEffect(() => {
    const id = setInterval(() => {
      setPoints((prev) => [...prev.slice(1), 30 + Math.random() * 40]);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  const w = 100, h = 32, max = 80, min = 10, step = w / (points.length - 1);
  const norm = points.map((p, i) => [i * step, h - ((p - min) / (max - min)) * h]);
  const line = norm.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-8" preserveAspectRatio="none">
      <path d={line} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
    </svg>
  );
}

export default function SensorsPage() {
  const ref = useDashPageAnim<HTMLDivElement>();
  const [query, setQuery] = useState('');
  const [values, setValues] = useState<Record<string, number>>({});

  useEffect(() => {
    const id = setInterval(() => {
      setValues((prev) => {
        const next: Record<string, number> = { ...prev };
        sensors.forEach((s) => {
          next[s.id] = +(20 + Math.random() * 60).toFixed(1);
        });
        return next;
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const filtered = sensors.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.type.toLowerCase().includes(query.toLowerCase()) ||
    s.device.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div ref={ref} className="p-6 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div data-dash-anim className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">Sensores</h1>
          <p className="mt-1 text-[14px] text-[#6b7280]">{sensors.length} sensores ativos em 6 dispositivos</p>
        </div>
        <button className="btn-primary text-[13px] !py-2.5"><Plus className="w-4 h-4" />Adicionar sensor</button>
      </div>

      <div data-dash-anim className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nome, tipo ou dispositivo..."
          className="w-full h-9 pl-9 pr-4 rounded-lg bg-white border border-[#eff1f5] text-[13px] focus:border-[#c8cdd8] focus:outline-none transition-colors"
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((s) => {
          const Icon = sensorIcons[s.type] || Gauge;
          const liveValue = values[s.id] != null ? values[s.id].toFixed(1).replace('.', ',') : s.value;
          return (
            <div key={s.id} data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] p-5 card-hover">
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#e0f7f5] flex items-center justify-center"><Icon className="w-4 h-4 text-[#00b4a6]" /></div>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse-dot" />
                  <span className="text-[10.5px] font-medium text-[#10b981]">Ativo</span>
                </span>
              </div>
              <div className="text-[14px] font-medium text-[#0a0a0f]">{s.name}</div>
              <div className="text-[11px] text-[#9ca3af] mt-0.5">{s.type} · {s.device}</div>
              <div className="mt-3 text-[22px] font-medium tracking-tight text-[#0a0a0f]">{liveValue}</div>
              <div className="mt-2"><Sparkline color="#00b4a6" /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
