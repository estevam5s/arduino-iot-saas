import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Casa inteligente',
    subtitle: 'Controle iluminação, climatização, portões e segurança com Arduino e ESP32.',
    badge: 'Soluções',
    sections: [
      { heading: 'Iluminação', body: 'Controle PWM de LEDs, cenas por ambiente e automações por horário ou presença.' },
      { heading: 'Climatização', body: 'Termostatos conectados com controle remoto e aprendizado de padrões de uso.' },
      { heading: 'Segurança', body: 'Sensores de porta, câmeras e fechaduras com alertas em tempo real e histórico completo.' },
    ],
    cta: { text: 'Começar grátis', href: '/login' },
  }} />;
}
