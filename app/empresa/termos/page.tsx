import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Termos de uso',
    subtitle: 'Os termos sob os quais você usa a plataforma Arduino IoT Dashboard.',
    badge: 'Empresa',
    sections: [
      { heading: 'Uso aceitável', body: 'A plataforma deve ser usada para monitorar e controlar dispositivos de sua propriedade ou autorizados. É proibido usar para ataques, espionagem ou atividades ilegais.' },
      { heading: 'Contas', body: 'Você é responsável por manter a segurança de sua conta e credenciais. Notifique violações imediatamente.' },
      { heading: 'Disponibilidade', body: 'SLA de 99,99% para planos Pro e Enterprise. Créditos proporcionais em caso de descumprimento.' },
      { heading: 'Cancelamento', body: 'Cancele a qualquer momento. Dados são mantidos por 30 dias após cancelamento, depois excluídos permanentemente.' },
    ],
  }} />;
}
