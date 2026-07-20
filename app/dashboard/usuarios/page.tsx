'use client';
import { useState } from 'react';
import { useDashPageAnim } from '@/hooks/use-dash-page-anim';
import { users } from '@/lib/mock-data';
import { UserPlus, MoreVertical, Shield, Wrench, Eye, User, Mail, Clock } from 'lucide-react';

const roleConfig: Record<string, { icon: any; color: string; bg: string }> = {
  'Admin': { icon: Shield, color: '#0066cc', bg: '#e0efff' },
  'Engenheiro': { icon: Wrench, color: '#00b4a6', bg: '#e0f7f5' },
  'Operador': { icon: User, color: '#f59e0b', bg: '#fffbeb' },
  'Visualizador': { icon: Eye, color: '#9ca3af', bg: '#f7f8fa' },
};

export default function UsersPage() {
  const ref = useDashPageAnim<HTMLDivElement>();
  const [userList, setUserList] = useState(users);

  return (
    <div ref={ref} className="p-6 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div data-dash-anim className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-[#0a0a0f]">Usuários</h1>
          <p className="mt-1 text-[14px] text-[#6b7280]">{userList.length} usuários · {userList.filter((u) => u.status === 'active').length} ativos</p>
        </div>
        <button className="btn-primary text-[13px] !py-2.5"><UserPlus className="w-4 h-4" />Convidar usuário</button>
      </div>

      <div data-dash-anim className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(roleConfig).map(([role, cfg]) => (
          <div key={role} className="rounded-xl bg-white border border-[#eff1f5] p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: cfg.bg, color: cfg.color }}>
              <cfg.icon className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[20px] font-medium tracking-tight text-[#0a0a0f]">{userList.filter((u) => u.role === role).length}</div>
              <div className="text-[11px] text-[#9ca3af] font-medium">{role}</div>
            </div>
          </div>
        ))}
      </div>

      <div data-dash-anim className="rounded-xl bg-white border border-[#eff1f5] overflow-hidden">
        <div className="grid grid-cols-[1.5fr_1.5fr_1fr_1fr_40px] gap-4 px-6 py-3 border-b border-[#eff1f5] text-[10.5px] font-semibold uppercase tracking-wider text-[#9ca3af]">
          <div>Usuário</div><div>E-mail</div><div>Função</div><div>Última atividade</div><div></div>
        </div>
        {userList.map((u) => {
          const role = roleConfig[u.role];
          return (
            <div key={u.id} className="grid grid-cols-[1.5fr_1.5fr_1fr_1fr_40px] gap-4 px-6 py-4 border-b border-[#eff1f5] last:border-0 hover:bg-[#fafbfc] transition-colors items-center">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00b4a6] to-[#0066cc] flex items-center justify-center text-white text-[11px] font-medium">
                  {u.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <div className="text-[13px] font-medium text-[#0a0a0f]">{u.name}</div>
                  <div className="text-[10.5px] text-[#9ca3af]">{u.id}</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[12.5px] text-[#4a5066]"><Mail className="w-3.5 h-3.5 text-[#9ca3af]" />{u.email}</div>
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium px-2.5 py-1 rounded-full" style={{ background: role.bg, color: role.color }}>
                  <role.icon className="w-3 h-3" />{u.role}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[12px] text-[#9ca3af]"><Clock className="w-3.5 h-3.5" />{u.lastSeen}</div>
              <button className="text-[#9ca3af] hover:text-[#0a0a0f] transition-colors"><MoreVertical className="w-4 h-4" /></button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
