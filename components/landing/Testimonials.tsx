'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    text: 'Substituímos três ferramentas separadas pelo Arduino IoT Dashboard. Nossos engenheiros de campo agora veem cada sensor em um só lugar, e o broker MQTT é rocha sólida.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Mara Okonkwo',
    role: 'Head de IoT, Verdant Farms',
  },
  {
    text: 'A latência em tempo real é absurda — 120ms do ESP32 ao dashboard. Usamos para coordenar mais de 4.000 inversores solares em três países.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Lukas Berg',
    role: 'Engenheiro Líder, Tessera Energy',
  },
  {
    text: 'O construtor de automações permitiu que nossa equipe de operações configurasse alertas e atuadores sem escrever uma linha de código.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Priya Nair',
    role: 'Diretora de Operações, Helix Robotics',
  },
  {
    text: 'Logs de auditoria, permissões por papel e credenciais por dispositivo deixaram nossa equipe de segurança feliz no primeiro dia. Raro para uma plataforma IoT.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Daniel Voss',
    role: 'CTO, Polaris IoT',
  },
  {
    text: 'Ensinamos sistemas embarcados com ele. Alunos passam de piscar um LED a um dashboard ao vivo em uma única tarde.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Aisha Rahman',
    role: 'Professora, TU Delft',
  },
  {
    text: 'A API é limpa, a documentação é excelente e os webhooks disparam de forma confiável. Integramos com todo o nosso pipeline de CI num fim de semana.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Tom Whitfield',
    role: 'Fundador, Foundry Works',
  },
  {
    text: 'A plataforma se pagou na primeira semana. Nossa equipe de campo reduziu o tempo de resposta a incidentes em 73%.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Carlos Mendes',
    role: 'Diretor de Engenharia, AgroTech',
  },
  {
    text: 'Implantamos em 47 fábricas sem escrever um único script personalizado. O construtor de automações cobre todos os nossos casos de uso.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Sofia Castro',
    role: 'Gerente de Automação, Indústria 4.0',
  },
  {
    text: 'O suporte é excepcional. Responderam em 12 minutos no meio da noite e resolveram um problema de broker que pararia nossa produção.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Hassan Ali',
    role: 'Engenheiro de DevOps, SmartCity',
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.ul
        animate={{ translateY: '-50%' }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        className="flex flex-col gap-6 pb-6 bg-transparent transition-colors duration-300 list-none m-0 p-0"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <motion.li
                  key={`${index}-${i}`}
                  aria-hidden={index === 1 ? 'true' : 'false'}
                  tabIndex={index === 1 ? -1 : 0}
                  whileHover={{
                    scale: 1.03,
                    y: -8,
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.05)',
                    transition: { type: 'spring', stiffness: 400, damping: 17 },
                  }}
                  whileFocus={{
                    scale: 1.03,
                    y: -8,
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.05)',
                    transition: { type: 'spring', stiffness: 400, damping: 17 },
                  }}
                  className="p-10 rounded-3xl border border-[#eff1f5] shadow-lg shadow-black/5 max-w-xs w-full bg-white transition-all duration-300 cursor-default select-none group focus:outline-none focus:ring-2 focus:ring-[#00b4a6]/30"
                >
                  <blockquote className="m-0 p-0">
                    <p className="text-[#4a5066] leading-relaxed font-normal m-0 transition-colors duration-300 text-[14px]">
                      {text}
                    </p>
                    <footer className="flex items-center gap-3 mt-6">
                      <img
                        width={40}
                        height={40}
                        src={image}
                        alt={`Avatar de ${name}`}
                        className="h-10 w-10 rounded-full object-cover ring-2 ring-[#f7f8fa] group-hover:ring-[#00b4a6]/30 transition-all duration-300 ease-in-out"
                      />
                      <div className="flex flex-col">
                        <cite className="font-semibold not-italic tracking-tight leading-5 text-[#0a0a0f] transition-colors duration-300 text-[13.5px]">
                          {name}
                        </cite>
                        <span className="text-[12px] leading-5 tracking-tight text-[#9ca3af] mt-0.5 transition-colors duration-300">
                          {role}
                        </span>
                      </div>
                    </footer>
                  </blockquote>
                </motion.li>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.ul>
    </div>
  );
};

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="bg-transparent py-24 relative overflow-hidden section-padding">
      <motion.div
        initial={{ opacity: 0, y: 50, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], opacity: { duration: 0.8 } }}
        className="container-wide z-10 mx-auto"
      >
        <div className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-16">
          <div className="flex justify-center">
            <div className="border border-[#e4e7ed] py-1 px-4 rounded-full text-xs font-semibold tracking-wide uppercase text-[#4a5066] bg-[#fafbfc]/50 transition-colors">
              Depoimentos
            </div>
          </div>
          <h2 id="testimonials-heading" className="text-4xl md:text-5xl font-medium tracking-tight mt-6 text-center text-[#0a0a0f] transition-colors">
            Amado por equipes de engenharia
          </h2>
          <p className="text-center mt-5 text-[#4a5066] text-lg leading-relaxed max-w-sm transition-colors">
            Descubra como milhares de equipes simplificam suas operações de IoT com nossa plataforma.
          </p>
        </div>

        <div
          className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[740px] overflow-hidden"
          role="region"
          aria-label="Depoimentos em rolagem"
        >
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </motion.div>
    </section>
  );
}
