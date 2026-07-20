'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { GradientWave } from '@/components/ui/gradient-wave';
import {
  Cpu, Radio, Wifi, Activity, Thermometer, Droplets, Zap, Gauge,
  ArrowRight, Play, Circle, TrendingUp, CircuitBoard,
} from 'lucide-react';

const stats = [
  { value: '99,99%', label: 'Disponibilidade' },
  { value: '120ms', label: 'Latência média' },
  { value: '50K+', label: 'Dispositivos' },
  { value: '2,4M', label: 'Pontos/dia' },
];

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets = root.querySelectorAll('[data-hero-anim]');
    targets.forEach((el) => { (el as HTMLElement).style.opacity = '0'; });

    anime.timeline({ easing: 'cubicBezier(0.16, 1, 0.3, 1)' })
      .add({
        targets: root.querySelectorAll('[data-hero-anim="badge"]'),
        opacity: [0, 1],
        translateY: [-16, 0],
        duration: 700,
      })
      .add({
        targets: root.querySelectorAll('[data-hero-anim="title"]'),
        opacity: [0, 1],
        translateY: [40, 0],
        duration: 1000,
      }, '-=400')
      .add({
        targets: root.querySelectorAll('[data-hero-anim="subtitle"]'),
        opacity: [0, 1],
        translateY: [24, 0],
        duration: 800,
      }, '-=600')
      .add({
        targets: root.querySelectorAll('[data-hero-anim="cta"]'),
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 700,
        delay: anime.stagger(100),
      }, '-=500')
      .add({
        targets: root.querySelectorAll('[data-hero-anim="stat"]'),
        opacity: [0, 1],
        translateY: [24, 0],
        duration: 700,
        delay: anime.stagger(80),
      }, '-=400')
      .add({
        targets: root.querySelectorAll('[data-hero-anim="dash"]'),
        opacity: [0, 1],
        translateY: [48, 0],
        scale: [0.94, 1],
        duration: 1100,
      }, '-=800');
  }, []);

  return (
    <section ref={rootRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16">
      {/* WebGL animated gradient background */}
      <GradientWave
        colors={['#00b4a6', '#ffffff', '#0066cc', '#ffffff', '#00b4a6', '#f0f7f5']}
        className="opacity-60"
        noiseSpeed={0.000008}
        deform={{ incline: 0.3, noiseAmp: 200, noiseFlow: 4 }}
      />

      {/* Main hero card — per heroe.md structure */}
      <div className="z-10 mt-20 mx-auto max-w-6xl w-full px-4">
        <div
          data-hero-anim="badge"
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#e4e7ed] bg-white/80 backdrop-blur-md shadow-sm">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-[#00b4a6] opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-[#00b4a6]" />
            </span>
            <span className="text-[12.5px] font-medium text-[#4a5066]">
              Suporte nativo a ESP32-S3 disponível
            </span>
          </div>
        </div>

        {/* Headline + subtitle row */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mb-10">
          <h1
            data-hero-anim="title"
            className="text-[clamp(2.5rem,7vw,5rem)] font-medium tracking-[-0.04em] leading-[1.05] text-center lg:text-left text-[#0a0a0f] mix-blend-overlay"
          >
            A plataforma IoT para hardware de verdade
          </h1>
          <p
            data-hero-anim="subtitle"
            className="max-w-md text-[16px] md:text-[17px] leading-[1.55] text-[#4a5066] text-center lg:text-left"
          >
            Monitore, automatize e escale sua frota de Arduino e ESP32 a partir
            de um único dashboard. MQTT, WebSockets, alertas inteligentes e
            segurança de nível empresarial — feito para engenheiros.
          </p>
        </div>

        {/* CTA row */}
        <div data-hero-anim="cta" className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <a href="/login" className="btn-primary group">
            Começar gratuitamente
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a href="#showcase" className="btn-secondary group">
            <Play className="w-3.5 h-3.5 fill-current" />
            Ver demonstração
          </a>
        </div>

        {/* Dashboard mockup */}
        <div data-hero-anim="dash" className="relative">
          <DashboardMockup />
        </div>

        {/* Stats row */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((s, i) => (
            <div key={s.label} data-hero-anim="stat" className="text-center">
              <div className="text-[clamp(1.75rem,4vw,2.5rem)] font-medium tracking-tight text-[#0a0a0f]">
                {s.value}
              </div>
              <div className="mt-1 text-[12px] text-[#6b7280] font-medium">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ DASHBOARD MOCKUP ============================================================ */
function DashboardMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 bg-gradient-to-br from-[#00b4a6]/15 via-[#0066cc]/8 to-transparent rounded-3xl blur-2xl" />

      {/* Floating chips */}
      <FloatingChip className="absolute -top-5 -left-4 animate-float z-20" icon={<Thermometer className="w-3.5 h-3.5 text-[#f97316]" />} label="Temp" value="24,6°C" sub="Sensor #4" />
      <FloatingChip className="absolute top-1/3 -right-6 animate-float-delayed z-20" icon={<Wifi className="w-3.5 h-3.5 text-[#00b4a6]" />} label="MQTT" value="Online" sub="3 tópicos" dot />
      <FloatingChip className="absolute -bottom-5 left-16 animate-float-slow z-20" icon={<Zap className="w-3.5 h-3.5 text-[#f59e0b]" />} label="Energia" value="3,2 kW" sub="Relé ON" />

      {/* Main dashboard card */}
      <div className="relative rounded-2xl bg-white border border-[#e4e7ed] shadow-[0_24px_80px_-12px_rgba(10,10,15,0.18)] overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#eff1f5] bg-[#fafbfc]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#e4e7ed]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#e4e7ed]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#e4e7ed]" />
            </div>
            <span className="ml-3 text-[12px] font-medium text-[#6b7280]">dashboard.arduino-iot.io</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Circle className="w-2 h-2 fill-[#10b981] text-[#10b981] animate-pulse-dot" />
            <span className="text-[11px] font-medium text-[#10b981]">Todos os sistemas online</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-[0.08em] font-semibold text-[#9ca3af]">Visão geral</div>
              <div className="text-[15px] font-medium text-[#0a0a0f] mt-0.5">Estufa — Zona A</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10.5px] font-medium px-2 py-1 rounded-md bg-[#e3f5ed] text-[#00875a]">12 dispositivos</span>
              <span className="text-[10.5px] font-medium px-2 py-1 rounded-md bg-[#e0f7f5] text-[#00b4a6]">MQTT</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <MetricCard icon={<Thermometer className="w-3.5 h-3.5" />} label="Temperatura" value="24,6" unit="°C" trend="+0,4" color="#f97316" bg="#fff3e0" />
            <MetricCard icon={<Droplets className="w-3.5 h-3.5" />} label="Umidade" value="68" unit="%" trend="+2,1" color="#0066cc" bg="#e0efff" />
            <MetricCard icon={<Zap className="w-3.5 h-3.5" />} label="Consumo" value="3,2" unit="kW" trend="-0,3" color="#f59e0b" bg="#fffbeb" />
            <MetricCard icon={<Gauge className="w-3.5 h-3.5" />} label="CO₂" value="412" unit="ppm" trend="+8" color="#00b4a6" bg="#e0f7f5" />
          </div>

          <div className="rounded-xl border border-[#eff1f5] p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-[#00b4a6]" />
                <span className="text-[12px] font-medium text-[#0a0a0f]">Telemetria ao vivo</span>
              </div>
              <span className="text-[10.5px] text-[#9ca3af] font-medium">últimos 60s</span>
            </div>
            <MiniChart />
          </div>

          <div className="rounded-xl border border-[#eff1f5] divide-y divide-[#eff1f5]">
            <DeviceRow name="ESP32-Estufa-A" type="ESP32" status="online" metric="24,6°C" />
            <DeviceRow name="Arduino-Mega-Bomba" type="Mega 2560" status="online" metric="ON" />
            <DeviceRow name="ESP32-Solar" type="ESP32-S3" status="syncing" metric="2,4 kW" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FloatingChip({ className = '', icon, label, value, sub, dot = false }: { className?: string; icon: React.ReactNode; label: string; value: string; sub: string; dot?: boolean; }) {
  return (
    <div className={`${className} rounded-xl bg-white/95 backdrop-blur-md border border-[#e4e7ed] shadow-[0_8px_24px_-6px_rgba(10,10,15,0.12)] px-3 py-2.5 w-[140px]`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {icon}
          <span className="text-[10.5px] font-semibold text-[#6b7280] uppercase tracking-wide">{label}</span>
        </div>
        {dot && <span className="w-1.5 h-1.5 rounded-full bg-[#00b4a6] animate-pulse-dot" />}
      </div>
      <div className="mt-1 text-[15px] font-medium text-[#0a0a0f]">{value}</div>
      <div className="text-[10px] text-[#9ca3af]">{sub}</div>
    </div>
  );
}

function MetricCard({ icon, label, value, unit, trend, color, bg }: any) {
  const positive = trend.startsWith('+');
  return (
    <div className="rounded-xl border border-[#eff1f5] p-3.5 hover:border-[#c8cdd8] transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: bg, color }}>{icon}</div>
          <span className="text-[11px] font-medium text-[#6b7280]">{label}</span>
        </div>
        <span className={`text-[10px] font-semibold ${positive ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>{trend}</span>
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-[22px] font-medium tracking-tight text-[#0a0a0f]">{value}</span>
        <span className="text-[11px] text-[#9ca3af] font-medium">{unit}</span>
      </div>
    </div>
  );
}

function DeviceRow({ name, type, status, metric }: { name: string; type: string; status: 'online' | 'syncing'; metric: string; }) {
  return (
    <div className="flex items-center justify-between px-3.5 py-2.5">
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-md bg-[#f7f8fa] border border-[#eff1f5] flex items-center justify-center">
          <CircuitBoard className="w-3.5 h-3.5 text-[#4a5066]" />
        </div>
        <div>
          <div className="text-[12px] font-medium text-[#0a0a0f]">{name}</div>
          <div className="text-[10px] text-[#9ca3af]">{type}</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-medium text-[#0a0a0f]">{metric}</span>
        <span className="flex items-center gap-1">
          <span className={`w-1.5 h-1.5 rounded-full ${status === 'online' ? 'bg-[#10b981] animate-pulse-dot' : 'bg-[#f59e0b] animate-pulse-dot'}`} />
          <span className={`text-[10px] font-medium ${status === 'online' ? 'text-[#10b981]' : 'text-[#f59e0b]'}`}>{status === 'online' ? 'online' : 'sincronizando'}</span>
        </span>
      </div>
    </div>
  );
}

function MiniChart() {
  const points = [18, 22, 19, 26, 24, 28, 25, 30, 27, 32, 29, 34, 31, 33, 30, 35, 32, 36, 33, 38];
  const w = 280, h = 70, max = 42, min = 10;
  const step = w / (points.length - 1);
  const norm = points.map((p, i) => [i * step, h - ((p - min) / (max - min)) * h]);
  const line = norm.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  const area = `${line} L${w},${h} L0,${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[70px]" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00b4a6" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#00b4a6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#chartFill)" />
      <path d={line} fill="none" stroke="#00b4a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={norm[norm.length - 1][0]} cy={norm[norm.length - 1][1]} r="3" fill="#00b4a6" />
    </svg>
  );
}
