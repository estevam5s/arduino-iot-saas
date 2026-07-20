import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Webinars',
    subtitle: 'Sessões ao vivo e gravadas com engenheiros da plataforma e convidados do setor.',
    badge: 'Comunidade',
    sections: [
      { heading: 'Próximos', body: 'Arquitetura de escala para 10.000+ dispositivos — 28 de janeiro, 19h. Inscreva-se gratuitamente.' },
      { heading: 'Gravados', body: 'Acesse nossa biblioteca com mais de 40 webinars sobre MQTT, segurança, automação e casos de uso reais.' },
    ],
  }} />;
}
