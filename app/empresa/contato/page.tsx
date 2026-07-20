import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Contato',
    subtitle: 'Fale com nossa equipe sobre planos Enterprise, parcerias ou suporte.',
    badge: 'Empresa',
    sections: [
      { heading: 'Vendas', body: 'Para planos Enterprise e Education, responda em até 4 horas úteis. Inclua número aproximado de dispositivos e casos de uso.' },
      { heading: 'Suporte', body: 'Clientes Pro e Enterprise têm acesso a suporte por e-mail e chat. Plano Enterprise inclui canal dedicado no Slack.' },
      { heading: 'Parcerias', body: 'Fabricantes de hardware, integradores e consultorias — vamos conversar sobre integração e co-marketing.' },
    ],
    cta: { text: 'Enviar mensagem', href: '/login' },
  }} />;
}
