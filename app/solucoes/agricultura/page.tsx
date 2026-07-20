import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Agricultura inteligente',
    subtitle: 'Monitore solo, clima e irrigação em estufas e lavouras com sensores conectados a ESP32.',
    badge: 'Soluções',
    sections: [
      { heading: 'Estufas', body: 'Controle de temperatura, umidade e CO₂ com automações que ligam ventiladores, bombas e alertam a equipe quando os limites são ultrapassados.' },
      { heading: 'Irrigação', body: 'Sensores de umidade do solo acionam bombas automaticamente. Reduza desperdício de água em até 40%.' },
      { heading: 'Lavouras', body: 'Frotas de sensores LoRa conectadas via gateway ESP32 com dashboard centralizado e alertas por celular.' },
    ],
    cta: { text: 'Ver caso Verdant Farms', href: '/recursos/estudos-de-caso' },
  }} />;
}
