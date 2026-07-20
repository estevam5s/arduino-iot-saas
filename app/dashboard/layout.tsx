'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import anime from 'animejs';
import {
  LayoutDashboard, CircuitBoard, Gauge, Power, Zap, Bell,
  Users, Code2, Settings, ChevronLeft, Cpu, Search, Menu, X,
  Activity, Radio, Database, LogOut, Wifi,
} from 'lucide-react';

const navGroups = [
  {
    label: 'Geral',
    items: [
      { icon: LayoutDashboard, label: 'Visão geral', href: '/dashboard' },
      { icon: Activity, label: 'Telemetria', href: '/dashboard/telemetria' },
    ],
  },
  {
    label: 'Dispositivos',
    items: [
      { icon: CircuitBoard, label: 'Dispositivos', href: '/dashboard/dispositivos' },
      { icon: Gauge, label: 'Sensores', href: '/dashboard/sensores' },
      { icon: Power, label: 'Atuadores', href: '/dashboard/atuadores' },
      { icon: Radio, label: 'MQTT', href: '/dashboard/mqtt' },
    ],
  },
  {
    label: 'Automação',
    items: [
      { icon: Zap, label: 'Automações', href: '/dashboard/automacoes' },
      { icon: Bell, label: 'Alertas', href: '/dashboard/alertas' },
      { icon: Database, label: 'Histórico', href: '/dashboard/historico' },
    ],
  },
  {
    label: 'Administração',
    items: [
      { icon: Users, label: 'Usuários', href: '/dashboard/usuarios' },
      { icon: Code2, label: 'API & Webhooks', href: '/dashboard/api' },
      { icon: Settings, label: 'Configurações', href: '/dashboard/configuracoes' },
    ],
  },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const sidebarRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    if (!contentRef.current) return;
    anime({
      targets: contentRef.current,
      opacity: [0, 1],
      translateY: [16, 0],
      duration: 500,
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, [pathname]);

  useEffect(() => {
    if (!sidebarRef.current) return;
    anime({
      targets: sidebarRef.current,
      width: collapsed ? 72 : 260,
      duration: 300,
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
    Object.values(itemRefs.current).forEach((el) => {
      if (!el) return;
      anime({
        targets: el,
        opacity: [0.4, 1],
        translateX: [-6, 0],
        duration: 300,
        delay: anime.stagger(15),
        easing: 'cubicBezier(0.16, 1, 0.3, 1)',
      });
    });
  }, [collapsed]);

  const isActive = (href: string) => pathname === href;

  const SidebarContent = ({ onNavigate }: { onNavigate?: () => void }) => (
    <>
      <div className="h-16 flex items-center px-5 border-b border-white/8 shrink-0">
        <a href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
            <Cpu className="w-4.5 h-4.5 text-[#00b4a6]" strokeWidth={2.2} />
          </div>
          {!collapsed && (
            <span className="font-display text-[14px] font-medium tracking-tight whitespace-nowrap">Arduino IoT</span>
          )}
        </a>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {navGroups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/30">
                {group.label}
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <a
                  key={item.href}
                  ref={(el) => { itemRefs.current[item.href] = el; }}
                  href={item.href}
                  onClick={onNavigate}
                  className={`dash-sidebar-item flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium ${isActive(item.href) ? 'active' : 'text-white/60'} ${collapsed ? 'justify-center' : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                  {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
                </a>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/8 p-3 shrink-0">
        <div className={`flex items-center gap-3 px-3 py-2 rounded-lg ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00b4a6] to-[#0066cc] flex items-center justify-center text-white text-[11px] font-medium shrink-0">
            US
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-[12.5px] font-medium text-white truncate">Usuário</div>
              <div className="text-[10.5px] text-white/40 truncate">usuario@usuario.com</div>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={() => router.push('/login')}
              className="text-white/40 hover:text-white transition-colors"
              title="Sair"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-[#f7f8fa] overflow-hidden">
      <aside
        ref={sidebarRef}
        className={`hidden md:flex flex-col bg-[#0a0a0f] text-white shrink-0 ${collapsed ? 'w-[72px]' : 'w-[260px]'}`}
      >
        <SidebarContent />
        <div className="px-3 pb-3 shrink-0">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors text-[12px] font-medium"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
            {!collapsed && <span>Recolher</span>}
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="w-[260px] bg-[#0a0a0f] text-white flex flex-col">
            <div className="h-16 flex items-center justify-between px-5 border-b border-white/8">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <Cpu className="w-4.5 h-4.5 text-[#00b4a6]" strokeWidth={2.2} />
                </div>
                <span className="font-display text-[14px] font-medium tracking-tight">Arduino IoT</span>
              </div>
              <button onClick={() => setMobileOpen(false)} className="text-white/60"><X className="w-5 h-5" /></button>
            </div>
            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
              {navGroups.map((group) => (
                <div key={group.label}>
                  <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/30">{group.label}</div>
                  <div className="space-y-0.5">
                    {group.items.map((item) => (
                      <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`dash-sidebar-item flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium ${isActive(item.href) ? 'active' : 'text-white/60'}`}>
                        <item.icon className="w-4 h-4 shrink-0" strokeWidth={1.8} /><span>{item.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-[#eff1f5] flex items-center justify-between px-4 md:px-6 shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="md:hidden p-2 -ml-2 text-[#4a5066]"><Menu className="w-5 h-5" /></button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
              <input
                type="text"
                placeholder="Buscar dispositivos, sensores..."
                className="w-64 lg:w-80 h-9 pl-9 pr-4 rounded-lg bg-[#f7f8fa] border border-[#eff1f5] text-[13px] text-[#0a0a0f] placeholder:text-[#9ca3af] focus:bg-white focus:border-[#c8cdd8] focus:outline-none transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#e3f5ed] text-[#00875a]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse-dot" />
              <span className="text-[11.5px] font-medium">248 online</span>
            </div>
            <button className="relative p-2 rounded-lg hover:bg-[#f7f8fa] transition-colors">
              <Bell className="w-4.5 h-4.5 text-[#4a5066]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ef4444]" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00b4a6] to-[#0066cc] flex items-center justify-center text-white text-[11px] font-medium">
              US
            </div>
          </div>
        </header>

        <main ref={contentRef} className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
