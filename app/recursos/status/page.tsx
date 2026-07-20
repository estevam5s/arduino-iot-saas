import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Status do sistema',
    subtitle: 'Acompanhe a disponibilidade de cada componente da plataforma em tempo real.',
    badge: 'Ferramentas',
    sections: [
      { heading: 'Todos os sistemas operacionais', body: 'Broker MQTT, API REST, Dashboard, Ingestão de telemetria e Webhooks — todos com 99,99% de disponibilidade nos últimos 90 dias.' },
      { heading: 'Histórico de incidentes', body: 'Nenhum incidente nos últimos 30 dias. Última manutenção programada: 15 de janeiro, sem downtime.' },
    ],
  }} />;
}
