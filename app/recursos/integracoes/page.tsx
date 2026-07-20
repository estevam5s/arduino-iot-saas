import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Integrações',
    subtitle: 'Conecte sua frota de IoT a todo o seu stack — Slack, n8n, Zapier, Home Assistant, Grafana e mais.',
    badge: 'Recursos',
    sections: [
      { heading: 'Webhooks', body: 'Receba eventos de dispositivo, alerta e automação em qualquer endpoint HTTP. Retry automático com backoff exponencial.' },
      { heading: 'API REST', body: 'Documentação OpenAPI completa com SDKs para JavaScript, Python e Go. Autenticação por chave de API com escopos configuráveis.' },
      { heading: 'MQTT e WebSocket', body: 'Publique e subscreva tópicos diretamente do seu código. Broker compatível com MQTT 5.0 e TLS obrigatório.' },
    ],
    cta: { text: 'Ver integrações', href: '/dashboard/api' },
  }} />;
}
