'use client';
import { useState } from 'react';
import { useDashPageAnim } from '@/hooks/use-dash-page-anim';
import { allDevices } from '@/lib/mock-data';
import {
  CircuitBoard, Plus, Search, Filter, MoreVertical, X,
  Activity, Cpu, Wifi, Power, RefreshCw, Trash2, MapPin,
} from 'lucide-react';

export default function DevicesPage() {
  const ref = useDashPageAnim<HTMLDivElement>();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'online' | 'offline' | 'syncing'>('all');
  const [selected, setSelected] = useState<typeof allDevices[0] | null>(null);

  const filtered = allDevices.filter((d) => {
    const matchesQuery = d.name.toLowerCase().includes(query.toLowerCase()) || d.id.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === 'all' || d.status === filter;
    return matchesQuery && matchesFilter;
  });

  return (
    <div ref={ref} className="p-6 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div data-dash-anim className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">Dispositivos</h1>
          <p className="mt-1 text-[14px] text-[#6b7280]">{allDevices.length} dispositivos registrados · 8 online · 2 offline</p>
        </div>
        <button className="btn-primary text-[13px] !py-2.5"><Plus className="w-4 h-4" />Adicionar dispositivo</button>
      </div>

      <div data-dash-anim className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 max-w-sm w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar dispositivos..."
            className="w-full h-9 pl-9 pr-4 rounded-lg bg-white border border-[#eff1f5] text-[13px] focus:border-[#c8cdd8] focus:outline-none transition-colors"
          />
        </div>
        <div className="flex items-center gap-1.5">
          {(['all', 'online', 'syncing', 'offline'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-[12px] font-medium px-3 py-1.5 rounded-lg transition-colors ${filter === f ? 'bg-[#0a0a0f] text-white' : 'bg-white border border-[#eff1f5] text-[#4a5066] hover:bg-[#fafbfc]'}`}
            >
              {f === 'all' ? 'Todos' : f === 'online' ? 'Online' : f === 'syncing' ? 'Sincronizando' : 'Offline'}
            </button>
          ))}
        </div>
      </div>

      <div data-dash-anim className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: allDevices.length, icon: Cpu, color: '#4a5066', bg: '#f7f8fa' },
          { label: 'Online', value: allDevices.filter((d) => d.status === 'online').length, icon: Wifi, color: '#10b981', bg: '#e3f5ed' },
          { label: 'Sincronizando', value: allDevices.filter((d) => d.status === 'syncing').length, icon: RefreshCw, color: '#f59e0b', bg: '#fffbeb' },
          { label: 'Offline', value: allDevices.filter((d) => d.status === 'offline').length, icon: Power, color: '#ef4444', bg: '#fee2e2' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl bg-white border border-[#eff1f5] p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: s.bg, color: s.color }}>
              <s.icon className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[20px] font-medium tracking-tight text-[#0a0a0f]">{s.value}</div>
              <div className="text-[11px] text-[#9ca3af] font-medium">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] overflow-hidden">
        <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_40px] gap-4 px-6 py-3 border-b border-[#eff1f5] text-[11px] font-semibold uppercase tracking-wider text-[#9ca3af]">
          <div>Dispositivo</div><div>Tipo</div><div>Status</div><div>Valor</div><div>Última atividade</div><div></div>
        </div>
        {filtered.length === 0 ? (
          <div className="px-6 py-12 text-center text-[13px] text-[#9ca3af]">Nenhum dispositivo encontrado</div>
        ) : (
          filtered.map((d) => (
            <button
              key={d.id}
              onClick={() => setSelected(d)}
              className="w-full grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_40px] gap-4 px-6 py-3.5 border-b border-[#eff1f5] last:border-0 hover:bg-[#fafbfc] transition-colors items-center text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#f7f8fa] border border-[#eff1f5] flex items-center justify-center"><CircuitBoard className="w-3.5 h-3.5 text-[#4a5066]" /></div>
                <div><div className="text-[13px] font-medium text-[#0a0a0f]">{d.name}</div><div className="text-[10.5px] text-[#9ca3af]">{d.id} · {d.location}</div></div>
              </div>
              <div className="text-[12.5px] text-[#4a5066]">{d.type}</div>
              <div><span className="flex items-center gap-1.5"><span className={`w-1.5 h-1.5 rounded-full ${d.status === 'online' ? 'bg-[#10b981] animate-pulse-dot' : d.status === 'syncing' ? 'bg-[#f59e0b] animate-pulse-dot' : 'bg-[#ef4444]'}`} /><span className={`text-[11.5px] font-medium ${d.status === 'online' ? 'text-[#10b981]' : d.status === 'syncing' ? 'text-[#f59e0b]' : 'text-[#ef4444]'}`}>{d.status === 'online' ? 'Online' : d.status === 'syncing' ? 'Sincronizando' : 'Offline'}</span></span></div>
              <div className="text-[12.5px] font-medium text-[#0a0a0f]">{d.metric}</div>
              <div className="text-[12px] text-[#9ca3af]">{d.lastSeen}</div>
              <div className="text-[#9ca3af]"><MoreVertical className="w-4 h-4" /></div>
            </button>
          ))
        )}
      </div>

      {selected && <DeviceDetail device={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function DeviceDetail({ device, onClose }: { device: typeof allDevices[0]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end" onClick={onClose}>
      <div className="absolute inset-0 bg-black/30" />
      <div
        className="relative w-full max-w-md h-full bg-white shadow-2xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-[#eff1f5]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#f7f8fa] border border-[#eff1f5] flex items-center justify-center"><CircuitBoard className="w-4 h-4 text-[#4a5066]" /></div>
            <div><div className="text-[14px] font-medium text-[#0a0a0f]">{device.name}</div><div className="text-[11px] text-[#9ca3af]">{device.id}</div></div>
          </div>
          <button onClick={onClose} className="p-2 text-[#9ca3af] hover:text-[#0a0a0f] transition-colors"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-5 space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-[#f7f8fa] p-3">
              <div className="text-[10.5px] uppercase tracking-wider text-[#9ca3af] font-semibold">Status</div>
              <div className="mt-1 flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${device.status === 'online' ? 'bg-[#10b981] animate-pulse-dot' : device.status === 'syncing' ? 'bg-[#f59e0b] animate-pulse-dot' : 'bg-[#ef4444]'}`} />
                <span className="text-[13px] font-medium text-[#0a0a0f]">{device.status === 'online' ? 'Online' : device.status === 'syncing' ? 'Sincronizando' : 'Offline'}</span>
              </div>
            </div>
            <div className="rounded-lg bg-[#f7f8fa] p-3">
              <div className="text-[10.5px] uppercase tracking-wider text-[#9ca3af] font-semibold">Leitura atual</div>
              <div className="mt-1 text-[13px] font-medium text-[#0a0a0f]">{device.metric}</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-[#9ca3af]">Informações</div>
            {[
              { label: 'Tipo', value: device.type, icon: Cpu },
              { label: 'Localização', value: device.location, icon: MapPin },
              { label: 'Firmware', value: device.firmware, icon: Activity },
              { label: 'Última atividade', value: device.lastSeen, icon: RefreshCw },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between py-2 border-b border-[#eff1f5]">
                <div className="flex items-center gap-2 text-[12.5px] text-[#6b7280]"><row.icon className="w-3.5 h-3.5" />{row.label}</div>
                <div className="text-[12.5px] font-medium text-[#0a0a0f]">{row.value}</div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <button className="w-full h-10 rounded-lg bg-[#0a0a0f] text-white text-[13px] font-medium flex items-center justify-center gap-2 hover:bg-[#1a1a22] transition-colors"><RefreshCw className="w-4 h-4" />Reiniciar dispositivo</button>
            <button className="w-full h-10 rounded-lg border border-[#eff1f5] text-[13px] font-medium text-[#4a5066] flex items-center justify-center gap-2 hover:bg-[#fafbfc] transition-colors"><Power className="w-4 h-4" />Desligar</button>
            <button className="w-full h-10 rounded-lg border border-[#fee2e2] text-[13px] font-medium text-[#ef4444] flex items-center justify-center gap-2 hover:bg-[#fee2e2] transition-colors"><Trash2 className="w-4 h-4" />Remover dispositivo</button>
          </div>
        </div>
      </div>
    </div>
  );
}
