'use client';

import { useEffect, useState } from 'react';
import { Cpu, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Recursos', href: '#features' },
  { label: 'Demonstração', href: '#showcase' },
  { label: 'Casos de uso', href: '#use-cases' },
  { label: 'Integrações', href: '#integrations' },
  { label: 'Preços', href: '/precos' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-[#eff1f5]' : 'bg-transparent'}`}>
      <nav className="container-wide flex items-center justify-between h-16 md:h-18">
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-lg bg-[#0a0a0f] flex items-center justify-center overflow-hidden">
            <Cpu className="w-5 h-5 text-[#00b4a6]" strokeWidth={2.2} />
            <div className="absolute inset-0 bg-gradient-to-br from-[#00b4a6]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="font-display text-[15px] font-medium tracking-tight text-[#0a0a0f]">Arduino IoT</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-[13.5px] font-medium text-[#4a5066] hover:text-[#0a0a0f] transition-colors">{link.label}</a>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <a href="/login" className="text-[13.5px] font-medium text-[#0a0a0f] hover:text-[#4a5066] transition-colors">Entrar</a>
          <a href="/login" className="btn-primary text-[13.5px] !py-2.5 !px-5">Começar agora</a>
        </div>
        <button className="md:hidden p-2 -mr-2 text-[#0a0a0f]" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Abrir menu">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#eff1f5] animate-fade-in">
          <div className="container-wide py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="text-[15px] font-medium text-[#1a1d27] hover:text-[#00b4a6] transition-colors">{link.label}</a>
            ))}
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-[#eff1f5]">
              <a href="/login" className="text-[15px] font-medium text-[#4a5066]">Entrar</a>
              <a href="/login" className="btn-primary justify-center">Começar agora</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
