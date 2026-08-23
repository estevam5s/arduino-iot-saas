'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import anime from 'animejs';
import { Cpu, Mail, Lock, ArrowRight, Eye, EyeOff, ShieldCheck, Zap, Activity } from 'lucide-react';
import { loadTurnstile, ensureHuman, TURNSTILE_SITE_KEY } from "@/lib/turnstile-client";

const MOCK_EMAIL = 'usuario@usuario.com';
const MOCK_PASSWORD = 'usuario123';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadTurnstile(); }, []);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!formRef.current) return;
    const targets = formRef.current.querySelectorAll('[data-login-anim]');
    targets.forEach((el) => { (el as HTMLElement).style.opacity = '0'; });
    anime({
      targets,
      opacity: [0, 1],
      translateY: [24, 0],
      duration: 800,
      delay: anime.stagger(100),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    if (typeof (e as any)?.preventDefault === "function") (e as any).preventDefault();
    const __h = await ensureHuman(); if (!__h.ok) { try { (setError as any)(__h.reason || "Verificação anti-robô falhou."); } catch {} return; }

    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
        router.push('/dashboard');
      } else {
        setError('E-mail ou senha incorretos. Verifique suas credenciais.');
        setLoading(false);
        anime({
          targets: formRef.current,
          translateX: [
            { value: -8, duration: 80 },
            { value: 8, duration: 80 },
            { value: -4, duration: 80 },
            { value: 0, duration: 80 },
          ],
          easing: 'easeInOutQuad',
        });
      }
    }, 600);
  };

  const fillMock = () => {
    setEmail(MOCK_EMAIL);
    setPassword(MOCK_PASSWORD);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left: form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white">
        <div ref={formRef} className="w-full max-w-sm">
          {/* Logo */}
          <a href="/" data-login-anim className="flex items-center gap-2.5 mb-12">
            <div className="w-9 h-9 rounded-lg bg-[#0a0a0f] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-[#00b4a6]" strokeWidth={2.2} />
            </div>
            <span className="font-display text-[15px] font-medium tracking-tight text-[#0a0a0f]">Arduino IoT</span>
          </a>

          <h1 data-login-anim className="text-[28px] font-medium tracking-tight text-[#0a0a0f]">
            Bem-vindo de volta
          </h1>
          <p data-login-anim className="mt-2 text-[14px] text-[#6b7280]">
            Entre para acessar seu dashboard IoT
          </p>

          {/* Mock credentials hint */}
          <div data-login-anim className="mt-5 rounded-xl border border-[#e0f7f5] bg-[#f0fbfa] p-3.5">
            <div className="flex items-center gap-2 mb-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00b4a6]" />
              <span className="text-[11.5px] font-semibold text-[#006b5a] uppercase tracking-wide">Credenciais de demonstração</span>
            </div>
            <div className="text-[12px] text-[#4a5066] font-mono space-y-0.5">
              <div>E-mail: <span className="text-[#0a0a0f] font-medium">usuario@usuario.com</span></div>
              <div>Senha: <span className="text-[#0a0a0f] font-medium">usuario123</span></div>
            </div>
            <button onClick={fillMock} className="mt-2 text-[11px] font-medium text-[#00b4a6] hover:text-[#006b5a] transition-colors">
              Preencher automaticamente →
            </button>
          </div>

          {/* Form */}
          <form data-login-anim onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-[12.5px] font-medium text-[#4a5066] mb-1.5 block">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-11 pl-10 pr-4 rounded-lg border border-[#c8cdd8] bg-white text-[14px] text-[#0a0a0f] placeholder:text-[#c4c9d4] focus:border-[#00b4a6] focus:ring-2 focus:ring-[#00b4a6]/15 focus:outline-none transition-all"
                  placeholder="seu@email.com"
                />
              </div>
            </div>

            <div>
              <label className="text-[12.5px] font-medium text-[#4a5066] mb-1.5 block">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full h-11 pl-10 pr-10 rounded-lg border border-[#c8cdd8] bg-white text-[14px] text-[#0a0a0f] placeholder:text-[#c4c9d4] focus:border-[#00b4a6] focus:ring-2 focus:ring-[#00b4a6]/15 focus:outline-none transition-all"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9ca3af] hover:text-[#4a5066] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-lg border border-[#fee2e2] bg-[#fef2f2] px-3.5 py-2.5 text-[12.5px] text-[#ef4444] font-medium">
                {error}
              </div>
            )}

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-[#c8cdd8] accent-[#0a0a0f]" />
                <span className="text-[12.5px] text-[#4a5066]">Manter conectado</span>
              </label>
              <a href="#" className="text-[12.5px] font-medium text-[#0066cc] hover:text-[#0052a3] transition-colors">Esqueceu a senha?</a>
            </div>

            {TURNSTILE_SITE_KEY && (
              <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="auto" data-language="pt-br" data-size="flexible" />
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-full bg-[#0a0a0f] text-white text-[14px] font-medium hover:bg-[#1a1d27] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Entrando...
                </span>
              ) : (
                <>
                  Entrar
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p data-login-anim className="mt-6 text-center text-[13px] text-[#6b7280]">
            Não tem uma conta?{' '}
            <a href="/login" className="font-medium text-[#0a0a0f] hover:text-[#00b4a6] transition-colors">Criar conta grátis</a>
          </p>
        </div>
      </div>

      {/* Right: visual panel */}
      <div className="hidden lg:flex flex-1 bg-[#0a0a0f] relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-[#00b4a6]/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[300px] bg-[#0066cc]/12 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-md p-12 text-white">
          <h2 className="text-[36px] font-medium tracking-tight leading-[1.1]">
            Gerencie sua frota IoT com <span className="gradient-text-teal">precisão</span>
          </h2>
          <p className="mt-4 text-[16px] text-white/60 leading-[1.55]">
            Monitore milhares de dispositivos Arduino e ESP32 em tempo real, com automações inteligentes e segurança de nível empresarial.
          </p>

          <div className="mt-10 space-y-4">
            {[
              { icon: Activity, title: 'Telemetria em tempo real', desc: 'Latência média de 120ms via WebSockets' },
              { icon: Zap, title: 'Automações inteligentes', desc: 'Regras visuais sem código' },
              { icon: ShieldCheck, title: 'Segurança empresarial', desc: 'Criptografia, RBAC e auditoria' },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <f.icon className="w-4.5 h-4.5 text-[#00b4a6]" />
                </div>
                <div>
                  <div className="text-[14px] font-medium text-white">{f.title}</div>
                  <div className="text-[12.5px] text-white/50">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
