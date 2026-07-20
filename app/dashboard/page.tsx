'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import {
  Thermometer, Droplets, Zap, Gauge, Activity, CircuitBoard,
  Radio, AlertTriangle, TrendingUp, TrendingDown, Power, ArrowUpRight, Cpu,
} from 'lucide-react';
import { allDevices, automations } from '@/lib/mock-data';

export default function DashboardOverview() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [temp, setTemp] = useState(24.6);
  const [humidity, setHumidity] = useState(68);
  const [power2, setPower2] = useState(3.2);

  useEffect(() => {
    const id = setInterval(() => {
      setTemp((v) => +(v + (Math.random() - 0.5) * 0.4).toFixed(1));
      setHumidity((v) => Math.max(40, Math.min(85, Math.round(v + (Math.random() - 0.5) * 2))));
      setPower2((v) => +(Math.max(1, Math.min(8, v + (Math.random() - 0.5) * 0.3))).toFixed(1));
    }, 3000);
    return () => clearInterval(id);
  }, []);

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

    const chartPath = rootRef.current.querySelector('[data-chart-path]') as SVGPathElement;
    if (chartPath) {
      const length = chartPath.getTotalLength();
      chartPath.style.strokeDasharray = `${length}`;
      chartPath.style.strokeDashoffset = `${length}`;
      anime({
        targets: chartPath,
        strokeDashoffset: [length, 0],
        duration: 1800,
        easing: 'cubicBezier(0.16, 1, 0.3, 1)',
      });
    }
  }, []);

  const metrics = [
    { icon: Thermometer, label: 'Temperatura', value: temp.toFixed(1).replace('.', ','), unit: '°C', trend: '+0,4', up: true, color: '#f97316', bg: '#fff3e0' },
    { icon: Droplets, label: 'Umidade', value: String(humidity), unit: '%', trend: '+2,1', up: true, color: '#0066cc', bg: '#e0efff' },
    { icon: Zap, label: 'Consumo', value: power2.toFixed(1).replace('.', ','), unit: 'kW', trend: '-0,3', up: false, color: '#f59e0b', bg: '#fffbeb' },
    { icon: Gauge, label: 'CO₂', value: '412', unit: 'ppm', trend: '+8', up: true, color: '#00b4a6', bg: '#e0f7f5' },
  ];

  const alerts = [
    { t: 'Temperatura alta', s: 'Zona A — Estufa', time: 'há 5 min', c: '#ef4444', bg: '#fee2e2' },
    { t: 'Bomba 3 reparada', s: 'Sistema de irrigação', time: 'há 22 min', c: '#10b981', bg: '#e3f5ed' },
    { t: 'Sincronização completa', s: 'Painel solar', time: 'há 1 h', c: '#00b4a6', bg: '#e0f7f5' },
    { t: 'Bateria fraca', s: 'Sensor remoto #7', time: 'há 2 h', c: '#f59e0b', bg: '#fffbeb' },
  ];

  return (
    <div ref={rootRef} className="p-6 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div data-dash-anim className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">Visão geral</h1>
          <p className="mt-1 text-[14px] text-[#6b7280]">Estufa Industrial — Zona A · 12 dispositivos ativos</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-medium px-3 py-1.5 rounded-full bg-[#e0f7f5] text-[#00b4a6]">MQTT conectado</span>
          <span className="text-[12px] font-medium px-3 py-1.5 rounded-full bg-[#e3f5ed] text-[#00875a] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse-dot" />Sistema saudável
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] p-5 card-hover">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: m.bg, color: m.color }}>
                  <m.icon className="w-4 h-4" />
                </div>
                <span className="text-[12.5px] font-medium text-[#6b7280]">{m.label}</span>
              </div>
              <span className={`flex items-center gap-0.5 text-[11px] font-semibold ${m.up ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
                {m.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {m.trend}
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-[28px] font-medium tracking-tight text-[#0a0a0f]">{m.value}</span>
              <span className="text-[12px] text-[#9ca3af] font-medium">{m.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-4">
        <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="text-[15px] font-medium text-[#0a0a0f]">Telemetria — últimas 24h</div>
              <div className="text-[12px] text-[#9ca3af] mt-0.5">Temperatura · Umidade · Consumo</div>
            </div>
            <div className="flex gap-1.5">
              {['1h', '6h', '24h', '7d'].map((t, i) => (
                <span key={t} className={`text-[11px] font-medium px-2.5 py-1 rounded-md cursor-pointer transition-colors ${i === 2 ? 'bg-[#0a0a0f] text-white' : 'bg-[#f7f8fa] text-[#6b7280] hover:bg-[#eff1f5]'}`}>{t}</span>
              ))}
            </div>
          </div>
          <DashChart />
          <div className="flex items-center gap-5 mt-4">
            {[{ c: '#00b4a6', l: 'Temperatura' }, { c: '#0066cc', l: 'Umidade' }, { c: '#f59e0b', l: 'Consumo' }].map((x) => (
              <div key={x.l} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: x.c }} />
                <span className="text-[11.5px] text-[#6b7280] font-medium">{x.l}</span>
              </div>
            ))}
          </div>
        </div>

        <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#f59e0b]" />
              <span className="text-[15px] font-medium text-[#0a0a0f]">Alertas recentes</span>
            </div>
            <a href="/dashboard/alertas" className="text-[11.5px] font-medium text-[#0066cc] hover:text-[#0052a3] flex items-center gap-0.5 transition-colors">
              Ver todos <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
          <div className="space-y-2.5">
            {alerts.map((a) => (
              <div key={a.t} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#fafbfc] transition-colors">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: a.bg }}>
                  <AlertTriangle className="w-3.5 h-3.5" style={{ color: a.c }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium text-[#0a0a0f]">{a.t}</div>
                  <div className="text-[11.5px] text-[#9ca3af]">{a.s}</div>
                </div>
                <span className="text-[10.5px] text-[#9ca3af] whitespace-nowrap">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-4">
        <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#eff1f5]">
            <div className="flex items-center gap-2">
              <CircuitBoard className="w-4 h-4 text-[#4a5066]" />
              <span className="text-[15px] font-medium text-[#0a0a0f]">Dispositivos</span>
            </div>
            <a href="/dashboard/dispositivos" className="text-[11.5px] font-medium text-[#0066cc] hover:text-[#0052a3] flex items-center gap-0.5 transition-colors">
              Gerenciar <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
          <div className="divide-y divide-[#eff1f5]">
            {allDevices.slice(0, 6).map((d) => (
              <div key={d.id} className="flex items-center justify-between px-6 py-3.5 hover:bg-[#fafbfc] transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#f7f8fa] border border-[#eff1f5] flex items-center justify-center">
                    <CircuitBoard className="w-4 h-4 text-[#4a5066]" />
                  </div>
                  <div>
                    <div className="text-[13px] font-medium text-[#0a0a0f]">{d.name}</div>
                    <div className="text-[11px] text-[#9ca3af]">{d.type} · {d.lastSeen}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[12.5px] font-medium text-[#0a0a0f]">{d.metric}</span>
                  <span className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${d.status === 'online' ? 'bg-[#10b981] animate-pulse-dot' : d.status === 'syncing' ? 'bg-[#f59e0b] animate-pulse-dot' : 'bg-[#ef4444]'}`} />
                    <span className={`text-[11px] font-medium ${d.status === 'online' ? 'text-[#10b981]' : d.status === 'syncing' ? 'text-[#f59e0b]' : 'text-[#ef4444]'}`}>
                      {d.status === 'online' ? 'Online' : d.status === 'syncing' ? 'Sincronizando' : 'Offline'}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div data-dash-anim className="space-y-4">
          <div className="rounded-xl bg-white border border-[#eff1f5] p-6">
            <div className="flex items-center gap-2 mb-4">
              <Radio className="w-4 h-4 text-[#00b4a6]" />
              <span className="text-[15px] font-medium text-[#0a0a0f]">Tópicos MQTT</span>
            </div>
            <div className="space-y-2">
              {[
                { t: 'sensores/zona-a/temperatura', m: `${temp.toFixed(1)}°C` },
                { t: 'sensores/zona-a/umidade', m: `${humidity}%` },
                { t: 'atuadores/bomba/3', m: 'ON' },
                { t: 'status/solar/potencia', m: '2.4kW' },
              ].map((x) => (
                <div key={x.t} className="flex items-center justify-between text-[11.5px] font-mono py-1">
                  <span className="text-[#4a5066]">{x.t}</span>
                  <span className="text-[#0a0a0f] font-medium">{x.m}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#0a0a0f] text-white p-6">
            <div className="flex items-center gap-2 mb-3">
              <Power className="w-4 h-4 text-[#00b4a6]" />
              <span className="text-[15px] font-medium">Automação ativa</span>
            </div>
            <div className="text-[12.5px] text-white/60 leading-[1.6]">
              <span className="font-medium text-white">SE</span> temperatura &gt; 28°C
              <br />
              <span className="font-medium text-white">ENTÃO</span> ligar bomba · alertar equipe
            </div>
            <div className="mt-3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse-dot" />
              <span className="text-[11px] text-white/50">Executada {automations[0].runs} vezes hoje</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashChart() {
  const series = [
    { color: '#00b4a6', points: [20,24,22,28,26,30,28,32,30,34,32,36,34,33,31,35,33,37,35,38,36,40,38,42] },
    { color: '#0066cc', points: [50,52,55,53,58,60,57,62,60,65,63,68,66,70,68,72,70,74,72,76,74,78,76,80] },
    { color: '#f59e0b', points: [30,32,31,33,35,34,36,38,37,39,38,40,42,41,43,42,44,43,45,44,46,45,47,48] },
  ];
  const w = 700, h = 220, max = 90, min = 0, step = w / 23;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[220px]" preserveAspectRatio="none">
      {[0.25, 0.5, 0.75].map((p) => (
        <line key={p} x1="0" y1={h * p} x2={w} y2={h * p} stroke="#eff1f5" strokeWidth="1" />
      ))}
      {series.map((s, si) => {
        const norm = s.points.map((p, i) => [i * step, h - ((p - min) / (max - min)) * h]);
        const line = norm.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
        return (
          <path key={si} d={line} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} data-chart-path={si === 0 ? 'true' : undefined} />
        );
      })}
    </svg>
  );
}
