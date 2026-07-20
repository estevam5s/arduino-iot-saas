'use client';

import {
  Activity, Thermometer, Droplets, Zap, Gauge, Cpu,
  Radio, CircuitBoard, Bell, TrendingUp, Power, Wifi,
} from 'lucide-react';

export default function DashboardShowcase() {
  return (
    <section id="showcase" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[#00b4a6]/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="container-wide relative">
        <div className="max-w-2xl mx-auto text-center" data-anime="reveal">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00b4a6]">O dashboard</span>
          <h2 className="text-display-lg mt-3 text-[#0a0a0f]">Um painel único para cada dispositivo</h2>
          <p className="mt-4 text-[17px] text-[#4a5066] leading-[1.55]">Combine métricas ao vivo, gráficos, controles de dispositivos e automações em um layout personalizado. Arraste, solte, pronto.</p>
        </div>
        <div className="mt-16" data-anime="scale">
          <BigDashboard />
        </div>
      </div>
    </section>
  );
}

function BigDashboard() {
  return (
    <div className="relative">
      <div className="absolute -inset-8 bg-gradient-to-br from-[#00b4a6]/10 via-[#0066cc]/6 to-transparent rounded-3xl blur-3xl" />
      <div className="relative rounded-2xl bg-white border border-[#e4e7ed] shadow-[0_32px_100px_-20px_rgba(10,10,15,0.22)] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#eff1f5] bg-[#fafbfc]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#0a0a0f] flex items-center justify-center"><Cpu className="w-4 h-4 text-[#00b4a6]" /></div>
            <div>
              <div className="text-[14px] font-medium text-[#0a0a0f]">Arduino IoT Dashboard</div>
              <div className="text-[11px] text-[#9ca3af]">Produção — Todas as regiões</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#e3f5ed] text-[#00875a] flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse-dot" />248 dispositivos online</span>
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#e0f7f5] text-[#00b4a6]">MQTT conectado</span>
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#f7f8fa] text-[#6b7280]">v3.0.4</span>
          </div>
        </div>
        <div className="p-5 md:p-6 grid lg:grid-cols-[200px_1fr] gap-5">
          <aside className="hidden lg:flex flex-col gap-1">
            {[
              { icon: Activity, label: 'Visão geral', active: true },
              { icon: CircuitBoard, label: 'Dispositivos' },
              { icon: Radio, label: 'MQTT' },
              { icon: Bell, label: 'Alertas' },
              { icon: TrendingUp, label: 'Análises' },
              { icon: Power, label: 'Automações' },
              { icon: Wifi, label: 'Integrações' },
            ].map((item) => (
              <div key={item.label} className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${item.active ? 'bg-[#0a0a0f] text-white' : 'text-[#4a5066] hover:bg-[#f7f8fa]'}`}>
                <item.icon className="w-4 h-4" strokeWidth={1.8} />{item.label}
              </div>
            ))}
            <div className="mt-auto pt-4 border-t border-[#eff1f5]">
              <div className="flex items-center gap-2.5 px-3 py-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#00b4a6] to-[#0066cc] flex items-center justify-center text-white text-[11px] font-medium">EN</div>
                <div><div className="text-[12px] font-medium text-[#0a0a0f]">Equipe Eng.</div><div className="text-[10px] text-[#9ca3af]">Admin</div></div>
              </div>
            </div>
          </aside>
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <ShowcaseMetric icon={Thermometer} label="Temp. média" value="24,6" unit="°C" color="#f97316" bg="#fff3e0" trend="+0,4" />
              <ShowcaseMetric icon={Droplets} label="Umidade" value="68" unit="%" color="#0066cc" bg="#e0efff" trend="+2,1" />
              <ShowcaseMetric icon={Zap} label="Consumo" value="3,2" unit="kW" color="#f59e0b" bg="#fffbeb" trend="-0,3" />
              <ShowcaseMetric icon={Gauge} label="CO₂" value="412" unit="ppm" color="#00b4a6" bg="#e0f7f5" trend="+8" />
            </div>
            <div className="grid md:grid-cols-[1.6fr_1fr] gap-4">
              <div className="rounded-xl border border-[#eff1f5] p-5">
                <div className="flex items-center justify-between mb-4">
                  <div><div className="text-[13px] font-medium text-[#0a0a0f]">Telemetria — últimas 24h</div><div className="text-[11px] text-[#9ca3af]">Temperatura · Umidade · Energia</div></div>
                  <div className="flex gap-2">{['1h', '6h', '24h', '7d'].map((t, i) => (<span key={t} className={`text-[10.5px] font-medium px-2 py-1 rounded-md ${i === 2 ? 'bg-[#0a0a0f] text-white' : 'bg-[#f7f8fa] text-[#6b7280]'}`}>{t}</span>))}</div>
                </div>
                <BigChart />
                <div className="flex items-center gap-4 mt-3"><Legend color="#00b4a6" label="Temperatura" /><Legend color="#0066cc" label="Umidade" /><Legend color="#f59e0b" label="Energia" /></div>
              </div>
              <div className="rounded-xl border border-[#eff1f5] p-5">
                <div className="text-[13px] font-medium text-[#0a0a0f] mb-3">Status dos dispositivos</div>
                <div className="space-y-2.5">
                  {[{ name: 'ESP32-Estufa-A', status: 'online', metric: '24,6°C' }, { name: 'Arduino-Mega-Bomba', status: 'online', metric: 'ON' }, { name: 'ESP32-Solar', status: 'syncing', metric: '2,4 kW' }, { name: 'ESP8266-Clima', status: 'online', metric: '1013 hPa' }, { name: 'Arduino-Uno-Portão', status: 'offline', metric: '—' }].map((d) => (
                    <div key={d.name} className="flex items-center justify-between text-[12px]">
                      <div className="flex items-center gap-2"><span className={`w-1.5 h-1.5 rounded-full ${d.status === 'online' ? 'bg-[#10b981] animate-pulse-dot' : d.status === 'syncing' ? 'bg-[#f59e0b] animate-pulse-dot' : 'bg-[#ef4444]'}`} /><span className="font-medium text-[#0a0a0f]">{d.name}</span></div>
                      <span className="text-[#6b7280]">{d.metric}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-[#eff1f5] p-4">
                <div className="text-[12px] font-medium text-[#0a0a0f] mb-2">Alertas recentes</div>
                {[{ t: 'Temp. alta', s: 'Zona A', c: '#ef4444' }, { t: 'Reparado', s: 'Bomba 3', c: '#10b981' }, { t: 'Sincronizado', s: 'Solar', c: '#00b4a6' }].map((a) => (
                  <div key={a.t} className="flex items-center gap-2 py-1.5 text-[11.5px]"><span className="w-1.5 h-1.5 rounded-full" style={{ background: a.c }} /><span className="font-medium text-[#0a0a0f]">{a.t}</span><span className="text-[#9ca3af]">· {a.s}</span></div>
                ))}
              </div>
              <div className="rounded-xl border border-[#eff1f5] p-4">
                <div className="text-[12px] font-medium text-[#0a0a0f] mb-2">Tópicos MQTT</div>
                {['sensores/zona-a/temp', 'atuadores/bomba/3', 'status/solar'].map((t) => (<div key={t} className="text-[11px] font-mono text-[#4a5066] py-1">{t}</div>))}
              </div>
              <div className="rounded-xl border border-[#eff1f5] p-4">
                <div className="text-[12px] font-medium text-[#0a0a0f] mb-2">Automação</div>
                <div className="text-[11.5px] text-[#4a5066] leading-[1.5]"><span className="font-medium text-[#0a0a0f]">SE</span> temp &gt; 28°C<br /><span className="font-medium text-[#0a0a0f]">ENTÃO</span> ligar bomba · alertar equipe</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShowcaseMetric({ icon: Icon, label, value, unit, color, bg, trend }: any) {
  const positive = trend.startsWith('+');
  return (
    <div className="rounded-xl border border-[#eff1f5] p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2"><div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: bg, color }}><Icon className="w-3.5 h-3.5" /></div><span className="text-[11.5px] font-medium text-[#6b7280]">{label}</span></div>
        <span className={`text-[10.5px] font-semibold ${positive ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>{trend}</span>
      </div>
      <div className="mt-2 flex items-baseline gap-1"><span className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">{value}</span><span className="text-[11px] text-[#9ca3af] font-medium">{unit}</span></div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (<div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} /><span className="text-[11px] text-[#6b7280] font-medium">{label}</span></div>);
}

function BigChart() {
  const series = [
    { color: '#00b4a6', points: [20,24,22,28,26,30,28,32,30,34,32,36,34,33,31,35,33,37,35,38,36,40,38,42] },
    { color: '#0066cc', points: [50,52,55,53,58,60,57,62,60,65,63,68,66,70,68,72,70,74,72,76,74,78,76,80] },
    { color: '#f59e0b', points: [30,32,31,33,35,34,36,38,37,39,38,40,42,41,43,42,44,43,45,44,46,45,47,48] },
  ];
  const w = 600, h = 180, max = 90, min = 0, step = w / 23;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[180px]" preserveAspectRatio="none">
      {[0.25, 0.5, 0.75].map((p) => (<line key={p} x1="0" y1={h * p} x2={w} y2={h * p} stroke="#eff1f5" strokeWidth="1" />))}
      {series.map((s, si) => {
        const norm = s.points.map((p, i) => [i * step, h - ((p - min) / (max - min)) * h]);
        const line = norm.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
        return <path key={si} d={line} fill="none" stroke={s.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />;
      })}
    </svg>
  );
}
