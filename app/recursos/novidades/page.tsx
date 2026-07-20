import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Novidades',
    subtitle: 'Acompanhe as últimas atualizações da plataforma — novos recursos, melhorias e correções.',
    badge: 'Recursos',
    sections: [
      { heading: 'Janeiro 2026', body: 'Lançamos o suporte nativo a ESP32-S3 com OTA seguro e provisionamento automático via BLE.' },
      { heading: 'Dezembro 2025', body: 'Novo construtor de automações visual com lógica SE/ENTÃO e suporte a condições aninhadas.' },
      { heading: 'Novembro 2025', body: 'RBAC avançado com papéis customizados e permissões granulares por recurso.' },
    ],
  }} />;
}
