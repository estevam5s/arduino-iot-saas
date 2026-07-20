'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { CheckCircleIcon, StarIcon } from 'lucide-react';
import Link from 'next/link';
import { motion, Transition } from 'framer-motion';

type FREQUENCY = 'monthly' | 'yearly';
const frequencies: FREQUENCY[] = ['monthly', 'yearly'];

interface PlanFeature {
  text: string;
  tooltip?: string;
}

interface Plan {
  name: string;
  info: string;
  price: {
    monthly: number;
    yearly: number;
  };
  features: PlanFeature[];
  btn: { text: string; href: string };
  highlighted?: boolean;
}

const plans: Plan[] = [
  {
    name: 'Maker',
    info: 'Para hobistas e projetos pequenos',
    price: { monthly: 0, yearly: 0 },
    features: [
      { text: 'Até 3 dispositivos' },
      { text: 'Dashboard em tempo real' },
      { text: 'Broker MQTT compartilhado' },
      { text: 'Histórico de 7 dias' },
      { text: 'Suporte da comunidade', tooltip: 'Obtenha respostas no nosso fórum e Discord' },
    ],
    btn: { text: 'Começar grátis', href: '/login' },
  },
  {
    name: 'Pro',
    info: 'Para engenheiros e frotas em crescimento',
    price: { monthly: 89, yearly: Math.round(89 * 12 * 0.85) },
    features: [
      { text: 'Até 100 dispositivos' },
      { text: 'Dashboards ilimitados' },
      { text: 'Broker MQTT dedicado', tooltip: 'Broker isolado para sua organização' },
      { text: 'Histórico de 1 ano' },
      { text: 'Alertas e automações' },
      { text: 'API REST e WebSocket' },
      { text: 'Suporte por e-mail', tooltip: 'Resposta garantida em até 24 horas' },
    ],
    btn: { text: 'Iniciar teste de 14 dias', href: '/login' },
    highlighted: true,
  },
  {
    name: 'Enterprise',
    info: 'Para equipes com frotas em produção',
    price: { monthly: 0, yearly: 0 },
    features: [
      { text: 'Dispositivos ilimitados' },
      { text: 'Implantação multi-região' },
      { text: 'Histórico ilimitado' },
      { text: 'SSO e RBAC avançado', tooltip: 'Integração SAML/OIDC com seu IdP' },
      { text: 'Logs e conformidade' },
      { text: 'Webhooks e integrações' },
      { text: 'Suporte 24/7 prioritário' },
      { text: 'CSM dedicado', tooltip: 'Gerente de sucesso do cliente dedicado' },
    ],
    btn: { text: 'Falar com vendas', href: '/login' },
  },
];

export function PricingSection({
  heading,
  description,
}: {
  heading: string;
  description?: string;
}) {
  const [frequency, setFrequency] = React.useState<FREQUENCY>('monthly');

  return (
    <div className="flex w-full flex-col items-center justify-center space-y-5 p-4">
      <div className="mx-auto max-w-xl space-y-2">
        <h2 className="text-center text-2xl font-medium tracking-tight md:text-3xl lg:text-4xl text-[#0a0a0f]">
          {heading}
        </h2>
        {description && (
          <p className="text-[#4a5066] text-center text-sm md:text-base">
            {description}
          </p>
        )}
      </div>
      <PricingFrequencyToggle frequency={frequency} setFrequency={setFrequency} />
      <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} frequency={frequency} />
        ))}
      </div>
    </div>
  );
}

function PricingFrequencyToggle({
  frequency,
  setFrequency,
}: {
  frequency: FREQUENCY;
  setFrequency: React.Dispatch<React.SetStateAction<FREQUENCY>>;
}) {
  return (
    <div className="bg-[#f7f8fa] mx-auto flex w-fit rounded-full border border-[#eff1f5] p-1">
      {frequencies.map((freq) => (
        <button
          key={freq}
          onClick={() => setFrequency(freq)}
          className="relative px-4 py-1.5 text-[13px] font-medium capitalize"
        >
          <span className="relative z-10 text-[#4a5066]">{freq === 'monthly' ? 'Mensal' : 'Anual'}</span>
          {frequency === freq && (
            <motion.span
              layoutId="frequency"
              transition={{ type: 'spring', duration: 0.4 }}
              className="bg-[#0a0a0f] absolute inset-0 z-10 rounded-full"
            />
          )}
          {frequency === freq && (
            <span className="absolute z-20 inset-0 flex items-center justify-center text-[13px] font-medium text-white">
              {freq === 'monthly' ? 'Mensal' : 'Anual'}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

function PricingCard({
  plan,
  frequency = 'monthly',
}: {
  plan: Plan;
  frequency?: FREQUENCY;
}) {
  const isEnterprise = plan.name === 'Enterprise';
  const priceLabel = isEnterprise ? 'Sob consulta' : `R$ ${plan.price[frequency]}`;
  const periodLabel = isEnterprise ? '' : frequency === 'monthly' ? '/mês' : '/ano';

  return (
    <div
      className={cn(
        'relative flex w-full flex-col rounded-lg border bg-white',
        plan.highlighted && 'border-[#0a0a0f] shadow-[0_24px_80px_-20px_rgba(10,10,15,0.25)]',
        !plan.highlighted && 'border-[#eff1f5]',
      )}
    >
      {plan.highlighted && (
        <BorderTrail
          style={{
            boxShadow: '0px 0px 60px 30px rgb(0 180 166 / 30%), 0 0 100px 60px rgb(0 0 0 / 20%)',
          }}
          size={100}
        />
      )}
      <div
        className={cn(
          'rounded-t-lg border-b p-4',
          plan.highlighted ? 'bg-[#0a0a0f] border-[#0a0a0f]' : 'bg-[#fafbfc] border-[#eff1f5]',
        )}
      >
        <div className="absolute top-2 right-2 z-10 flex items-center gap-2">
          {plan.highlighted && (
            <p className="bg-white flex items-center gap-1 rounded-md border border-[#eff1f5] px-2 py-0.5 text-xs text-[#0a0a0f]">
              <StarIcon className="h-3 w-3 fill-[#00b4a6] text-[#00b4a6]" />
              Popular
            </p>
          )}
          {frequency === 'yearly' && !isEnterprise && plan.price.monthly > 0 && (
            <p className="bg-[#00b4a6] text-white flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs">
              {Math.round(((plan.price.monthly * 12 - plan.price.yearly) / plan.price.monthly / 12) * 100)}% off
            </p>
          )}
        </div>
        <div className={cn('text-lg font-medium', plan.highlighted && 'text-white')}>{plan.name}</div>
        <p className={cn('text-sm font-normal', plan.highlighted ? 'text-white/60' : 'text-[#6b7280]')}>{plan.info}</p>
        <h3 className="mt-2 flex items-end gap-1">
          <span className={cn('text-3xl font-medium', plan.highlighted && 'text-white')}>{priceLabel}</span>
          <span className={cn(plan.highlighted ? 'text-white/60' : 'text-[#9ca3af]')}>{periodLabel}</span>
        </h3>
      </div>
      <div
        className={cn(
          'space-y-4 px-4 py-6 text-sm',
          plan.highlighted ? 'text-white/85' : 'text-[#4a5066]',
        )}
      >
        {plan.features.map((feature, index) => (
          <div key={index} className="flex items-center gap-2">
            <CheckCircleIcon className={cn('h-4 w-4', plan.highlighted ? 'text-[#00b4a6]' : 'text-[#00b4a6]')} />
            <TooltipProvider>
              <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <p className={cn(feature.tooltip && 'cursor-pointer border-b border-dashed border-current/30')}>
                    {feature.text}
                  </p>
                </TooltipTrigger>
                {feature.tooltip && (
                  <TooltipContent>
                    <p>{feature.tooltip}</p>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          </div>
        ))}
      </div>
      <div
        className={cn(
          'mt-auto w-full border-t p-3',
          plan.highlighted ? 'bg-[#0a0a0f] border-[#0a0a0f]' : 'bg-[#fafbfc] border-[#eff1f5]',
        )}
      >
        <Button
          className={cn('w-full', plan.highlighted && 'bg-[#00b4a6] text-white hover:bg-[#00a395]')}
          variant={plan.highlighted ? 'default' : 'outline'}
          asChild
        >
          <Link href={plan.btn.href}>{plan.btn.text}</Link>
        </Button>
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <section className="section-padding bg-white" id="precos">
      <div className="container-wide">
        <PricingSection
          heading="Escolha o plano ideal para sua frota"
          description="Comece grátis. Faça upgrade quando crescer. Sem taxas escondidas."
        />
      </div>
    </section>
  );
}

function BorderTrail({
  className,
  size = 60,
  transition,
  delay,
  onAnimationComplete,
  style,
}: {
  className?: string;
  size?: number;
  transition?: Transition;
  delay?: number;
  onAnimationComplete?: () => void;
  style?: React.CSSProperties;
}) {
  const BASE_TRANSITION = { repeat: Infinity, duration: 5, ease: 'linear' as const };
  return (
    <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]">
      <motion.div
        className={cn('absolute aspect-square bg-[#00b4a6]', className)}
        style={{ width: size, offsetPath: `rect(0 auto auto 0 round ${size}px)`, ...style }}
        animate={{ offsetDistance: ['0%', '100%'] }}
        transition={{ ...(transition ?? BASE_TRANSITION), delay }}
        onAnimationComplete={onAnimationComplete}
      />
    </div>
  );
}
