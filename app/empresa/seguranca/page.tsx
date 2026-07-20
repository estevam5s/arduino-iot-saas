import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Segurança',
    subtitle: 'Segurança de nível empresarial embutida em cada camada da plataforma.',
    badge: 'Empresa',
    sections: [
      { heading: 'Criptografia', body: 'TLS 1.3 em todas as conexões. MQTT com TLS obrigatório. Credenciais por dispositivo com escopo de tópicos.' },
      { heading: 'Autenticação', body: 'SSO via SAML/OIDC no plano Enterprise. 2FA TOTP disponível para todos. Chaves de API com escopos configuráveis.' },
      { heading: 'Conformidade', body: 'Logs de auditoria imutáveis. Retenção configurável. LGPD e GDPR compliant. Data residency em sa-east-1.' },
      { heading: 'Resposta a incidentes', body: 'Política de divulgação coordenada de vulnerabilidades. Resposta garantida em 48 horas.' },
    ],
  }} />;
}
