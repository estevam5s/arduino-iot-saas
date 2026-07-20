'use client';
import { useState } from 'react';
import { useDashPageAnim } from '@/hooks/use-dash-page-anim';
import {
  Code2, Webhook, Plus, Copy, Check, Key, Terminal,
  ArrowRight, Trash2, RefreshCw, Shield,
} from 'lucide-react';

const apiEndpoints = [
  { method: 'GET', path: '/v1/devices', desc: 'Lista todos os dispositivos' },
  { method: 'GET', path: '/v1/devices/{id}', desc: 'Detalhes de um dispositivo' },
  { method: 'POST', path: '/v1/devices', desc: 'Registra um novo dispositivo' },
  { method: 'PATCH', path: '/v1/devices/{id}', desc: 'Atualiza configurações' },
  { method: 'DELETE', path: '/v1/devices/{id}', desc: 'Remove um dispositivo' },
  { method: 'GET', path: '/v1/telemetry/{deviceId}', desc: 'Telemetria histórica' },
  { method: 'POST', path: '/v1/actuators/{id}/command', desc: 'Envia comando a atuador' },
  { method: 'GET', path: '/v1/automations', desc: 'Lista automações' },
];

const webhooks = [
  { id: 'WH-01', url: 'https://api.suaempresa.com/webhooks/iot', event: 'device.online', status: 'active', calls: 1247 },
  { id: 'WH-02', url: 'https://hooks.slack.com/services/T0/B0/xyz', event: 'alert.critical', status: 'active', calls: 38 },
  { id: 'WH-03', url: 'https://api.n8n.io/webhook/arduino-flow', event: 'sensor.threshold', status: 'active', calls: 892 },
  { id: 'WH-04', url: 'https://api.zapier.com/hooks/catch/123', event: 'automation.executed', status: 'paused', calls: 156 },
];

const methodColors: Record<string, string> = {
  'GET': '#0066cc', 'POST': '#10b981', 'PATCH': '#f59e0b', 'DELETE': '#ef4444',
};

export default function ApiPage() {
  const ref = useDashPageAnim<HTMLDivElement>();
  const [tab, setTab] = useState<'api' | 'webhooks'>('api');
  const [copied, setCopied] = useState(false);
  const apiKey = 'sk-arduino-iot-a7f3c9d2e8b1f4c6a9d3e7f2b5c8d1e4';

  const copy = () => {
    navigator.clipboard?.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div ref={ref} className="p-6 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div data-dash-anim className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">API & Webhooks</h1>
          <p className="mt-1 text-[14px] text-[#6b7280]">Integração programática com a plataforma</p>
        </div>
        <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#f7f8fa] border border-[#eff1f5]">
          <button onClick={() => setTab('api')} className={`text-[12.5px] font-medium px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 ${tab === 'api' ? 'bg-white text-[#0a0a0f] shadow-sm' : 'text-[#6b7280]'}`}>
            <Code2 className="w-3.5 h-3.5" />API REST
          </button>
          <button onClick={() => setTab('webhooks')} className={`text-[12.5px] font-medium px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 ${tab === 'webhooks' ? 'bg-white text-[#0a0a0f] shadow-sm' : 'text-[#6b7280]'}`}>
            <Webhook className="w-3.5 h-3.5" />Webhooks
          </button>
        </div>
      </div>

      {tab === 'api' ? (
        <>
          <div data-dash-anim className="rounded-xl bg-[#0a0a0f] text-white p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4 text-[#00b4a6]" />
                <span className="text-[14px] font-medium">Chave de API</span>
              </div>
              <span className="text-[10.5px] font-medium px-2 py-0.5 rounded-full bg-[#e3f5ed] text-[#00875a]">Ativa</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg p-3">
              <code className="flex-1 text-[12px] font-mono text-white/80 truncate">{apiKey}</code>
              <button onClick={copy} className="text-white/60 hover:text-white transition-colors shrink-0">
                {copied ? <Check className="w-4 h-4 text-[#10b981]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <div className="mt-3 text-[11.5px] text-white/40">Base URL: <code className="font-mono text-white/70">https://api.arduino-iot.io</code></div>
          </div>

          <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#eff1f5] flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#4a5066]" />
              <span className="text-[14px] font-medium text-[#0a0a0f]">Endpoints disponíveis</span>
            </div>
            <div className="divide-y divide-[#eff1f5]">
              {apiEndpoints.map((e) => (
                <div key={e.path + e.method} className="flex items-center gap-4 px-6 py-3.5 hover:bg-[#fafbfc] transition-colors">
                  <span className="text-[10.5px] font-bold font-mono px-2 py-1 rounded shrink-0 w-16 text-center" style={{ background: `${methodColors[e.method]}15`, color: methodColors[e.method] }}>{e.method}</span>
                  <code className="text-[12.5px] font-mono text-[#0a0a0f] flex-1">{e.path}</code>
                  <span className="text-[12px] text-[#9ca3af] hidden md:block">{e.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] p-6">
            <div className="text-[14px] font-medium text-[#0a0a0f] mb-3">Exemplo de requisição</div>
            <pre className="bg-[#0a0a0f] text-white/90 rounded-lg p-4 text-[12px] font-mono overflow-x-auto leading-[1.6]">{`curl -X GET https://api.arduino-iot.io/v1/devices \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json"`}</pre>
          </div>
        </>
      ) : (
        <>
          <div data-dash-anim className="flex justify-end">
            <button className="btn-primary text-[13px] !py-2.5"><Plus className="w-4 h-4" />Novo webhook</button>
          </div>

          <div data-dash-anim className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Entregues', value: webhooks.reduce((a, w) => a + w.calls, 0), color: '#10b981', bg: '#e3f5ed' },
              { label: 'Ativos', value: webhooks.filter((w) => w.status === 'active').length, color: '#00b4a6', bg: '#e0f7f5' },
              { label: 'Pausados', value: webhooks.filter((w) => w.status === 'paused').length, color: '#f59e0b', bg: '#fffbeb' },
              { label: 'Falhas (24h)', value: 3, color: '#ef4444', bg: '#fee2e2' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-white border border-[#eff1f5] p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: s.bg, color: s.color }}>
                  <Webhook className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[20px] font-medium tracking-tight text-[#0a0a0f]">{s.value}</div>
                  <div className="text-[11px] text-[#9ca3af] font-medium">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] overflow-hidden">
            <div className="grid grid-cols-[1.5fr_1.5fr_1fr_1fr_80px] gap-4 px-6 py-3 border-b border-[#eff1f5] text-[10.5px] font-semibold uppercase tracking-wider text-[#9ca3af]">
              <div>ID</div><div>URL</div><div>Evento</div><div>Chamadas</div><div></div>
            </div>
            {webhooks.map((w) => (
              <div key={w.id} className="grid grid-cols-[1.5fr_1.5fr_1fr_1fr_80px] gap-4 px-6 py-4 border-b border-[#eff1f5] last:border-0 hover:bg-[#fafbfc] transition-colors items-center">
                <div className="text-[12.5px] font-mono font-medium text-[#0a0a0f]">{w.id}</div>
                <div className="text-[11.5px] font-mono text-[#4a5066] truncate">{w.url}</div>
                <div><span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#f7f8fa] text-[#4a5066] font-mono">{w.event}</span></div>
                <div className="text-[12.5px] font-medium text-[#0a0a0f]">{w.calls.toLocaleString('pt-BR')}</div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${w.status === 'active' ? 'bg-[#10b981] animate-pulse-dot' : 'bg-[#9ca3af]'}`} />
                  <span className={`text-[10.5px] font-medium ${w.status === 'active' ? 'text-[#10b981]' : 'text-[#9ca3af]'}`}>{w.status === 'active' ? 'Ativo' : 'Pausado'}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
