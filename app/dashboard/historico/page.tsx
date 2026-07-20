'use client';
import { useState, useEffect } from 'react';
import { useDashPageAnim } from '@/hooks/use-dash-page-anim';
import { Database, Download, Calendar, TrendingUp, Thermometer, Droplets, Zap } from 'lucide-react';

const metrics = [
  { id: 'temp', label: 'Temperatura', unit: '°C', color: '#f97316', icon: Thermometer, base: 24, range: 4 },
  { id: 'humid', label: 'Umidade', unit: '%', color: '#0066cc', icon: Droplets, base: 68, range: 10 },
  { id: 'power', label: 'Consumo', unit: 'kW', color: '#f59e0b', icon: Zap, base: 3.2, range: 1.5 },
];

function generateData(metric: typeof metrics[0], points: number) {
  return Array.from({ length: points }, (_, i) => {
    const wave = Math.sin(i / 4) * metric.range * 0.3;
    const noise = (Math.random() - 0.5) * metric.range * 0.4;
    return +(metric.base + wave + noise).toFixed(2);
  });
}

export default function HistoryPage() {
  const ref = useDashPageAnim<HTMLDivElement>();
  const [range, setRange] = useState<'1h' | '24h' | '7d' | '30d'>('24h');
  const [selectedMetric, setSelectedMetric] = useState('temp');
  const [chartData, setChartData] = useState<number[]>([]);

  const points = range === '1h' ? 60 : range === '24h' ? 96 : range === '7d' ? 168 : 240;
  const metric = metrics.find((m) => m.id === selectedMetric)!;

  useEffect(() => {
    setChartData(generateData(metric, points));
  }, [selectedMetric, range, points, metric]);

  return (
    <div ref={ref} className="p-6 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div data-dash-anim className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">Histórico de dados</h1>
          <p className="mt-1 text-[14px] text-[#6b7280]">Análise de telemetria · {chartData.length} pontos coletados</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-9 px-3 rounded-lg bg-white border border-[#eff1f5] text-[12.5px] font-medium text-[#4a5066] flex items-center gap-1.5 hover:bg-[#fafbfc] transition-colors">
            <Calendar className="w-3.5 h-3.5" />{range === '1h' ? 'Última hora' : range === '24h' ? 'Últimas 24h' : range === '7d' ? 'Últimos 7 dias' : 'Últimos 30 dias'}
          </button>
          <button className="h-9 px-3 rounded-lg bg-[#0a0a0f] text-white text-[12.5px] font-medium flex items-center gap-1.5 hover:bg-[#1a1a22] transition-colors">
            <Download className="w-3.5 h-3.5" />Exportar CSV
          </button>
        </div>
      </div>

      <div data-dash-anim className="flex items-center gap-2">
        {(['1h', '24h', '7d', '30d'] as const).map((r) => (
          <button key={r} onClick={() => setRange(r)} className={`text-[12px] font-medium px-3 py-1.5 rounded-lg transition-colors ${range === r ? 'bg-[#0a0a0f] text-white' : 'bg-white border border-[#eff1f5] text-[#4a5066] hover:bg-[#fafbfc]'}`}>
            {r === '1h' ? '1 hora' : r === '24h' ? '24 horas' : r === '7d' ? '7 dias' : '30 dias'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {metrics.map((m) => (
          <button
            key={m.id}
            onClick={() => setSelectedMetric(m.id)}
            data-dash-anim
            className={`rounded-xl border p-5 text-left transition-all ${selectedMetric === m.id ? 'bg-white border-[#0a0a0f] shadow-sm' : 'bg-white border-[#eff1f5] hover:border-[#c8cdd8]'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${m.color}15`, color: m.color }}>
                  <m.icon className="w-4 h-4" />
                </div>
                <span className="text-[12.5px] font-medium text-[#6b7280]">{m.label}</span>
              </div>
              {selectedMetric === m.id && <span className="text-[10px] font-semibold uppercase tracking-wider text-[#00b4a6]">Selecionado</span>}
            </div>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">{m.base.toFixed(1).replace('.', ',')}</span>
              <span className="text-[12px] text-[#9ca3af] font-medium">{m.unit}</span>
            </div>
          </button>
        ))}
      </div>

      <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="text-[15px] font-medium text-[#0a0a0f]">{metric.label} — variação temporal</div>
            <div className="text-[12px] text-[#9ca3af] mt-0.5">Média: {(chartData.reduce((a, b) => a + b, 0) / (chartData.length || 1)).toFixed(2).replace('.', ',')} {metric.unit} · Máx: {Math.max(...(chartData.length ? chartData : [0])).toFixed(2).replace('.', ',')} · Mín: {Math.min(...(chartData.length ? chartData : [0])).toFixed(2).replace('.', ',')}</div>
          </div>
          <div className="flex items-center gap-1.5 text-[#10b981]">
            <TrendingUp className="w-4 h-4" />
            <span className="text-[12px] font-semibold">+2,3%</span>
          </div>
        </div>
        <HistoryChart data={chartData} color={metric.color} />
      </div>

      <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#eff1f5] flex items-center gap-2">
          <Database className="w-4 h-4 text-[#4a5066]" />
          <span className="text-[14px] font-medium text-[#0a0a0f]">Amostras recentes</span>
        </div>
        <div className="grid grid-cols-[1fr_1fr_1fr_1fr] gap-4 px-6 py-3 border-b border-[#eff1f5] text-[10.5px] font-semibold uppercase tracking-wider text-[#9ca3af]">
          <div>Timestamp</div><div>{metric.label}</div><div>Dispositivo</div><div>Status</div>
        </div>
        <div className="max-h-80 overflow-y-auto divide-y divide-[#eff1f5]">
          {chartData.slice(-15).reverse().map((v, i) => (
            <div key={i} className="grid grid-cols-[1fr_1fr_1fr_1fr] gap-4 px-6 py-3 text-[12.5px] hover:bg-[#fafbfc] transition-colors">
              <div className="text-[#9ca3af] font-mono">{new Date(Date.now() - i * 60000).toLocaleTimeString('pt-BR')}</div>
              <div className="font-medium text-[#0a0a0f]">{v.toFixed(2).replace('.', ',')} {metric.unit}</div>
              <div className="text-[#4a5066]">ESP32-Estufa-A</div>
              <div className="text-[#10b981] font-medium">OK</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HistoryChart({ data, color }: { data: number[]; color: string }) {
  if (!data.length) return <div className="h-[280px]" />;
  const w = 1000, h = 280, max = Math.max(...data) * 1.1, min = Math.min(...data) * 0.9;
  const step = w / (data.length - 1);
  const norm = data.map((p, i) => [i * step, h - ((p - min) / (max - min)) * h]);
  const line = norm.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  const area = `${line} L${w},${h} L0,${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[280px]" preserveAspectRatio="none">
      <defs>
        <linearGradient id="historyFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((p) => (
        <line key={p} x1="0" y1={h * p} x2={w} y2={h * p} stroke="#eff1f5" strokeWidth="1" />
      ))}
      <path d={area} fill="url(#historyFill)" />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
