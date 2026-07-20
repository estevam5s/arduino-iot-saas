import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Referência da API',
    subtitle: 'Documentação completa da API REST com exemplos em cURL, JavaScript e Python.',
    badge: 'Ferramentas',
    sections: [
      { heading: 'Autenticação', body: 'Use chaves de API com escopos configuráveis. Chaves podem ser revogadas a qualquer momento e têm rate limiting por plano.' },
      { heading: 'Endpoints', body: 'Dispositivos, sensores, atuadores, telemetria, automações, alertas, usuários e webhooks — todos com CRUD completo.' },
      { heading: 'Rate limiting', body: 'Plano Maker: 100 req/min. Pro: 1.000 req/min. Enterprise: personalizado.' },
    ],
    cta: { text: 'Ver API', href: '/dashboard/api' },
  }} />;
}
