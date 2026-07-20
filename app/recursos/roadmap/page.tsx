import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Roadmap',
    subtitle: 'Veja o que estamos construindo e vote nas funcionalidades que mais importam para você.',
    badge: 'Recursos',
    sections: [
      { heading: 'Em desenvolvimento', body: 'Edge computing em dispositivos ESP32, análise de anomalias com ML on-device, e exportação de telemetria para S3/BigQuery.' },
      { heading: 'Planejado', body: 'App mobile nativo, dashboard colaborativo em tempo real, e marketplace de integrações comunitárias.' },
      { heading: 'Sob consideração', body: 'Suporte a LoRaWAN, Zigbee e Matter. Modelos de ML customizados por projeto.' },
    ],
  }} />;
}
