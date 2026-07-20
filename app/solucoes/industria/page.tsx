import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Indústria 4.0',
    subtitle: 'Monitoramento de máquinas, manutenção preditiva e controle de processos em tempo real.',
    badge: 'Soluções',
    sections: [
      { heading: 'Manutenção preditiva', body: 'Sensores de vibração e temperatura em motores detectam falhas antes que parem a linha de produção.' },
      { heading: 'Controle de processos', body: 'Atuadores e válvulas controlados por automações baseadas em telemetria ao vivo.' },
      { heading: 'OEE', body: 'Calcule disponibilidade, performance e qualidade em tempo real com dashboards personalizados.' },
    ],
    cta: { text: 'Ver caso Helix Robotics', href: '/recursos/estudos-de-caso' },
  }} />;
}
