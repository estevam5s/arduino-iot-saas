'use client';
import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { Activity, Radio, TrendingUp, Gauge } from 'lucide-react';

export default function TelemetryPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [series, setSeries] = useState({
    temp: Array.from({ length: 40 }, (_, i) => 22 + Math.sin(i / 5) * 3),
    humid: Array.from({ length: 40 }, (_, i) => 65 + Math.cos(i / 4) * 6),
    power: Array.from({ length: 40 }, (_, i) => 3.2 + Math.sin(i / 6) * 0.8),
    co2: Array.from({ length: 40 }, (_, i) => 410 + Math.cos(i / 7) * 25),
  });

  useEffect(() => {
    if (!rootRef.current) return;
    const targets = rootRef.current.querySelectorAll('[data-dash-anim]');
    targets.forEach((el) => { (el as HTMLElement).style.opacity = '0'; });
    anime({
      targets,
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 700,
      delay: anime.stagger(60),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setSeries((prev) => ({
        temp: [...prev.temp.slice(1), 20 + Math.random() * 8],
        humid: [...prev.humid.slice(1), 60 + Math.random() * 15],
        power: [...prev.power.slice(1), 2.5 + Math.random() * 1.5],
        co2: [...prev.co2.slice(1), 380 + Math.random() * 60],
      }));
    }, 2000);
    return () => clearInterval(id);
  }, []);

  const cards = [
    { key: 'temp', label: 'Temperatura', unit: '°C', color: '#f97316', icon: Gauge, data: series.temp },
    { key: 'humid', label: 'Umidade', unit: '%', color: '#0066cc', icon: Activity, data: series.humid },
    { key: 'power', label: 'Consumo', unit: 'kW', color: '#f59e0b', icon: TrendingUp, data: series.power },
    { key: 'co2', label: 'CO₂', unit: 'ppm', color: '#00b4a6', icon: Radio, data: series.co2 },
  ];

  return (
    <div ref={rootRef} className="p-6 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div data-dash-anim className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">Telemetria em tempo real</h1>
          <p className="mt-1 text-[14px] text-[#6b7280]">Atualização a cada 2 segundos · ESP32-Estufa-A</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#e3f5ed] text-[#00875a]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse-dot" />
          <span className="text-[11.5px] font-medium">Streaming ao vivo</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {cards.map((c) => {
          const current = c.data[c.data.length - 1];
          return (
            <div key={c.key} data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${c.color}15`, color: c.color }}>
                    <c.icon className="w-4 h-4" />
                  </div>
                  <span className="text-[14px] font-medium text-[#0a0a0f]">{c.label}</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">{current.toFixed(1).replace('.', ',')}</span>
                  <span className="text-[12px] text-[#9ca3af] font-medium">{c.unit}</span>
                </div>
              </div>
              <LiveChart data={c.data} color={c.color} />
              <div className="flex justify-between mt-2 text-[10.5px] text-[#9ca3af] font-mono">
                <span>Mín: {Math.min(...c.data).toFixed(1)}</span>
                <span>Máx: {Math.max(...c.data).toFixed(1)}</span>
                <span>Média: {(c.data.reduce((a, b) => a + b, 0) / c.data.length).toFixed(1)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LiveChart({ data, color }: { data: number[]; color: string }) {
  const w = 400, h = 120;
  const max = Math.max(...data) * 1.1, min = Math.min(...data) * 0.9;
  const step = w / (data.length - 1);
  const norm = data.map((p, i) => [i * step, h - ((p - min) / (max - min)) * h]);
  const line = norm.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  const area = `${line} L${w},${h} L0,${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[120px]" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`fill-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#fill-${color})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={norm[norm.length - 1][0]} cy={norm[norm.length - 1][1]} r="3" fill={color} />
    </svg>
  );
}
