'use client';
import { useState } from 'react';
import { useDashPageAnim } from '@/hooks/use-dash-page-anim';
import {
  Settings, Bell, Shield, Radio, Globe, Save, Database,
  Mail, MessageSquare, Smartphone,
} from 'lucide-react';

const sections = [
  { id: 'platform', label: 'Plataforma', icon: Globe },
  { id: 'mqtt', label: 'MQTT', icon: Radio },
  { id: 'notifications', label: 'Notificações', icon: Bell },
  { id: 'security', label: 'Segurança', icon: Shield },
  { id: 'data', label: 'Dados', icon: Database },
];

export default function SettingsPage() {
  const ref = useDashPageAnim<HTMLDivElement>();
  const [active, setActive] = useState('platform');
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifSlack, setNotifSlack] = useState(false);
  const [notifSms, setNotifSms] = useState(false);
  const [twoFA, setTwoFA] = useState(true);
  const [retention, setRetention] = useState('365');

  return (
    <div ref={ref} className="p-6 md:p-8 max-w-[1200px] mx-auto">
      <div data-dash-anim className="mb-6">
        <h1 className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">Configurações</h1>
        <p className="mt-1 text-[14px] text-[#6b7280]">Gerencie as configurações da plataforma</p>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-6">
        <div data-dash-anim className="space-y-1">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-colors ${active === s.id ? 'bg-[#0a0a0f] text-white' : 'text-[#4a5066] hover:bg-[#fafbfc]'}`}
            >
              <s.icon className="w-4 h-4" />{s.label}
            </button>
          ))}
        </div>

        <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] p-6 space-y-6">
          {active === 'platform' && (
            <>
              <SettingRow label="Nome da organização" defaultValue="Estufa Industrial Ltda." />
              <SettingRow label="Fuso horário" defaultValue="America/Sao_Paulo" />
              <SettingRow label="Unidade de temperatura" defaultValue="Celsius (°C)" />
              <SettingRow label="Idioma" defaultValue="Português (Brasil)" />
            </>
          )}
          {active === 'mqtt' && (
            <>
              <SettingRow label="Broker URL" defaultValue="mqtts://broker.arduino-iot.io:8883" />
              <SettingRow label="Client ID prefix" defaultValue="arduino-iot-" />
              <SettingRow label="Keep-alive (s)" defaultValue="60" />
              <SettingRow label="QoS máximo" defaultValue="2" />
            </>
          )}
          {active === 'notifications' && (
            <>
              <div>
                <div className="text-[13px] font-medium text-[#0a0a0f] mb-3">Canais de notificação</div>
                <div className="space-y-3">
                  <ToggleRow icon={Mail} label="E-mail" desc="mara@verdant.com" enabled={notifEmail} onToggle={() => setNotifEmail(!notifEmail)} />
                  <ToggleRow icon={MessageSquare} label="Slack" desc="#iot-alerts" enabled={notifSlack} onToggle={() => setNotifSlack(!notifSlack)} />
                  <ToggleRow icon={Smartphone} label="SMS" desc="+55 11 9****-****" enabled={notifSms} onToggle={() => setNotifSms(!notifSms)} />
                </div>
              </div>
              <div className="pt-4 border-t border-[#eff1f5]">
                <div className="text-[13px] font-medium text-[#0a0a0f] mb-3">Severidades ativas</div>
                <div className="flex flex-wrap gap-2">
                  {['Crítico', 'Erro', 'Aviso', 'Info'].map((s, i) => (
                    <span key={s} className={`text-[11.5px] font-medium px-3 py-1.5 rounded-full ${i < 3 ? 'bg-[#e0f7f5] text-[#00b4a6]' : 'bg-[#f7f8fa] text-[#9ca3af]'}`}>{s}</span>
                  ))}
                </div>
              </div>
            </>
          )}
          {active === 'security' && (
            <>
              <ToggleRow icon={Shield} label="Autenticação em dois fatores" desc="Exige código TOTP no login" enabled={twoFA} onToggle={() => setTwoFA(!twoFA)} />
              <SettingRow label="Tempo de expiração de sessão (min)" defaultValue="60" />
              <SettingRow label="IPs permitidos" defaultValue="0.0.0.0/0 (qualquer)" />
              <div className="pt-4 border-t border-[#eff1f5]">
                <div className="text-[13px] font-medium text-[#0a0a0f] mb-2">Chaves de API ativas</div>
                <div className="text-[11.5px] text-[#9ca3af]">1 chave ativa · sk-arduino-iot-a7f3...d1e4</div>
              </div>
            </>
          )}
          {active === 'data' && (
            <>
              <div>
                <label className="text-[12.5px] font-medium text-[#4a5066] block mb-2">Retenção de telemetria (dias)</label>
                <select
                  value={retention}
                  onChange={(e) => setRetention(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg bg-white border border-[#eff1f5] text-[13px] text-[#0a0a0f] focus:border-[#c8cdd8] focus:outline-none"
                >
                  <option value="7">7 dias</option>
                  <option value="30">30 dias</option>
                  <option value="90">90 dias</option>
                  <option value="365">1 ano (365 dias)</option>
                  <option value="3650">Ilimitado</option>
                </select>
              </div>
              <SettingRow label="Backup automático" defaultValue="Diário às 03:00" />
              <SettingRow label="Região de armazenamento" defaultValue="São Paulo (sa-east-1)" />
              <div className="pt-4 border-t border-[#eff1f5] flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-medium text-[#0a0a0f]">Uso atual</div>
                  <div className="text-[11.5px] text-[#9ca3af]">2,4 GB de 50 GB</div>
                </div>
                <div className="w-32 h-2 rounded-full bg-[#eff1f5] overflow-hidden">
                  <div className="h-full bg-[#00b4a6] rounded-full" style={{ width: '4.8%' }} />
                </div>
              </div>
            </>
          )}

          <div className="pt-4 border-t border-[#eff1f5] flex justify-end">
            <button className="btn-primary text-[13px] !py-2.5"><Save className="w-4 h-4" />Salvar alterações</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingRow({ label, defaultValue }: { label: string; defaultValue: string }) {
  return (
    <div>
      <label className="text-[12.5px] font-medium text-[#4a5066] block mb-1.5">{label}</label>
      <input
        type="text"
        defaultValue={defaultValue}
        className="w-full h-10 px-3 rounded-lg bg-white border border-[#eff1f5] text-[13px] text-[#0a0a0f] focus:border-[#c8cdd8] focus:outline-none transition-colors"
      />
    </div>
  );
}

function ToggleRow({ icon: Icon, label, desc, enabled, onToggle }: { icon: any; label: string; desc: string; enabled: boolean; onToggle: () => void }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-[#fafbfc] border border-[#eff1f5]">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${enabled ? 'bg-[#e0f7f5] text-[#00b4a6]' : 'bg-[#f7f8fa] text-[#9ca3af]'}`}>
          <Icon className="w-4 h-4" />
        </div>
        <div>
          <div className="text-[13px] font-medium text-[#0a0a0f]">{label}</div>
          <div className="text-[11px] text-[#9ca3af]">{desc}</div>
        </div>
      </div>
      <button onClick={onToggle} className={`w-11 h-6 rounded-full p-0.5 transition-colors ${enabled ? 'bg-[#00b4a6]' : 'bg-[#e4e7ed]'}`}>
        <div className="w-5 h-5 rounded-full bg-white shadow-sm transition-transform" style={{ transform: enabled ? 'translateX(20px)' : 'translateX(0)' }} />
      </button>
    </div>
  );
}
