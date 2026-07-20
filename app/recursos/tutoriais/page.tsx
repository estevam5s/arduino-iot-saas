import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Tutoriais',
    subtitle: 'Aprenda passo a passo a conectar sensores, configurar automações e implantar sua frota de IoT.',
    badge: 'Comunidade',
    sections: [
      { heading: 'Iniciante', body: 'Do zero ao primeiro dashboard: conecte um ESP32, leia um sensor DHT22 e visualize os dados em tempo real.' },
      { heading: 'Intermediário', body: 'Configure automações com SE/ENTÃO, integre com Slack via webhooks e exporte dados para análise externa.' },
      { heading: 'Avançado', body: 'Provisionamento em massa, OTA seguro, TLS mútuo e arquiteturas multi-região.' },
    ],
  }} />;
}
