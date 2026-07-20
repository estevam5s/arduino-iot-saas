import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Privacidade',
    subtitle: 'Seus dados são seus. Ponto.',
    badge: 'Empresa',
    sections: [
      { heading: 'Coleta de dados', body: 'Coletamos apenas o necessário para operar a plataforma: telemetria dos seus dispositivos, credenciais de acesso e logs de auditoria.' },
      { heading: 'Uso', body: 'Nunca vendemos dados. Não usamos para publicidade. Telemetria é usada apenas para fornecer o serviço.' },
      { heading: 'Retenção', body: 'Configurável por plano. Você pode excluir dados a qualquer momento. Exclusão é permanente e irreversível.' },
      { heading: 'LGPD e GDPR', body: 'Totalmente compliant. Direitos do titular do dado garantidos: acesso, retificação, exclusão e portabilidade.' },
    ],
  }} />;
}
