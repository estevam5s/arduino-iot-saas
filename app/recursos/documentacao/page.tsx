import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Documentação',
    subtitle: 'Tudo que você precisa para conectar, configurar e escalar sua frota de IoT.',
    badge: 'Ferramentas',
    sections: [
      { heading: 'Guia de início rápido', body: 'Conecte seu primeiro dispositivo em menos de 10 minutos. Inclui diagrama de wiring, código de exemplo e configuração do dashboard.' },
      { heading: 'Guias práticos', body: 'Automação, alertas, multiusuário, API, webhooks, OTA e mais. Cada guia inclui código completo e testado.' },
      { heading: 'Arquitetura', body: 'Entenda como a plataforma funciona por baixo do capô: broker MQTT, ingestão de telemetria, armazenamento e API.' },
    ],
  }} />;
}
