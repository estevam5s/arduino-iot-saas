'use client';

import Link from 'next/link';
import { Cpu, Github, Twitter, Linkedin, Mail, ArrowUp } from 'lucide-react';

const navigation = [
  {
    id: 'recursos',
    name: 'Recursos',
    items: [
      { name: 'Dashboard', href: '/recursos/dashboard' },
      { name: 'Integrações', href: '/recursos/integracoes' },
      { name: 'Preços', href: '/precos' },
      { name: 'Novidades', href: '/recursos/novidades' },
      { name: 'Roadmap', href: '/recursos/roadmap' },
    ],
  },
  {
    id: 'comunidade',
    name: 'Comunidade',
    items: [
      { name: 'Blog', href: '/recursos/blog' },
      { name: 'Tutoriais', href: '/recursos/tutoriais' },
      { name: 'Comunidade', href: '/recursos/comunidade' },
      { name: 'Webinars', href: '/recursos/webinars' },
      { name: 'Estudos de caso', href: '/recursos/estudos-de-caso' },
      { name: 'GitHub', href: '/recursos/github' },
    ],
  },
  {
    id: 'solucoes',
    name: 'Soluções',
    items: [
      { name: 'Agricultura', href: '/solucoes/agricultura' },
      { name: 'Casa Inteligente', href: '/solucoes/casa-inteligente' },
      { name: 'Indústria', href: '/solucoes/industria' },
      { name: 'Energia Solar', href: '/solucoes/energia-solar' },
      { name: 'Robótica', href: '/solucoes/robotica' },
      { name: 'Educação', href: '/solucoes/educacao' },
    ],
  },
  {
    id: 'ferramentas',
    name: 'Ferramentas',
    items: [
      { name: 'Documentação', href: '/recursos/documentacao' },
      { name: 'Referência da API', href: '/recursos/api' },
      { name: 'Guia MQTT', href: '/recursos/mqtt' },
      { name: 'Quickstart ESP32', href: '/recursos/esp32' },
      { name: 'Biblioteca Arduino', href: '/recursos/arduino' },
      { name: 'Status', href: '/recursos/status' },
    ],
  },
  {
    id: 'empresa',
    name: 'Empresa',
    items: [
      { name: 'Sobre nós', href: '/empresa/sobre' },
      { name: 'Carreiras', href: '/empresa/carreiras' },
      { name: 'Contato', href: '/empresa/contato' },
      { name: 'Segurança', href: '/empresa/seguranca' },
      { name: 'Privacidade', href: '/empresa/privacidade' },
      { name: 'Termos', href: '/empresa/termos' },
    ],
  },
  {
    id: 'planos',
    name: 'Planos e Preços',
    items: [
      { name: 'Maker (Grátis)', href: '/precos#maker' },
      { name: 'Pro', href: '/precos#pro' },
      { name: 'Enterprise', href: '/precos#enterprise' },
      { name: 'Education', href: '/precos#education' },
      { name: 'Comparar planos', href: '/precos#comparar' },
      { name: 'Falar com vendas', href: '/empresa/contato' },
    ],
  },
];

const socials = [
  { Icon: Github, href: 'https://github.com', label: 'GitHub' },
  { Icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { Icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { Icon: Mail, href: 'mailto:contato@arduino-iot.io', label: 'E-mail' },
];

const Underline = 'hover:-translate-y-1 border border-dotted rounded-xl p-2.5 transition-transform flex items-center justify-center';

function handleScrollTop() {
  window.scroll({ top: 0, behavior: 'smooth' });
}

export default function Footer() {
  return (
    <footer className="border-ali/20 mx-auto w-full border-b border-t border-[#eff1f5] bg-white">
      {/* Brand + description */}
      <div className="relative mx-auto grid max-w-7xl items-center justify-center gap-6 p-10 pb-0 md:flex">
        <Link href="/" className="flex items-center justify-center">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#0a0a0f] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-[#00b4a6]" strokeWidth={2.2} />
            </div>
            <span className="font-display text-[15px] font-medium tracking-tight text-[#0a0a0f]">Arduino IoT</span>
          </div>
        </Link>
        <p className="bg-transparent text-center text-xs leading-5 text-[#4a5066] md:text-left max-w-2xl">
          A plataforma profissional para monitorar, gerenciar e automatizar dispositivos Arduino e ESP32 em escala.
          MQTT, WebSockets, alertas inteligentes e segurança de nível empresarial — feito para engenheiros de IoT.
        </p>
      </div>

      {/* Dotted divider */}
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="border-b border-dotted border-[#e4e7ed]" />
        {/* 6-column link grid */}
        <div className="py-10">
          <div className="grid grid-cols-2 flex-row justify-between gap-6 leading-6 md:flex">
            {navigation.map((section) => (
              <div key={section.id}>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#9ca3af] mb-3">{section.name}</h4>
                <ul role="list" className="flex flex-col space-y-2">
                  {section.items.map((item) => (
                    <li key={item.name} className="flow-root">
                      <Link href={item.href} className="text-sm text-[#4a5066] hover:text-[#0a0a0f] md:text-xs transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-b border-dotted border-[#e4e7ed]" />
      </div>

      {/* Social icons + scroll-to-top */}
      <div className="flex flex-wrap justify-center gap-y-6">
        <div className="flex flex-wrap items-center justify-center gap-3 gap-y-4 px-6">
          {socials.map(({ Icon, href, label }) => (
            <Link key={label} aria-label={label} href={href} rel="noreferrer" target="_blank" className={Underline + ' text-[#4a5066] hover:text-[#0a0a0f] hover:border-[#0a0a0f]'}>
              <Icon strokeWidth={1.5} className="h-5 w-5" />
            </Link>
          ))}
          <button onClick={handleScrollTop} aria-label="Voltar ao topo" className={Underline + ' text-[#4a5066] hover:text-[#0a0a0f] hover:border-[#0a0a0f]'}>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto mb-10 mt-10 flex flex-col justify-between text-center text-xs md:max-w-7xl">
        <div className="flex flex-row items-center justify-center gap-1 text-[#4a5066]">
          <span>©</span>
          <span>{new Date().getFullYear()}</span>
          <span>Arduino IoT Dashboard. Todos os direitos reservados.</span>
        </div>
        <div className="mt-3 flex items-center justify-center gap-4 text-[#9ca3af]">
          <Link href="/empresa/termos" className="hover:text-[#0a0a0f] transition-colors">Termos</Link>
          <Link href="/empresa/privacidade" className="hover:text-[#0a0a0f] transition-colors">Privacidade</Link>
          <Link href="/empresa/seguranca" className="hover:text-[#0a0a0f] transition-colors">Segurança</Link>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse-dot" />
            Todos os sistemas operacionais
          </span>
        </div>
      </div>
    </footer>
  );
}
