import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'GitHub',
    subtitle: 'Bibliotecas oficiais, exemplos de código, SDKs e templates de projeto.',
    badge: 'Comunidade',
    sections: [
      { heading: 'Repositórios', body: 'SDK JavaScript, Python e Go. Biblioteca Arduino para conexão simplificada com o broker. Templates de projeto para ESP32 e ESP8266.' },
      { heading: 'Contribuir', body: 'Aceitamos PRs. Leia nosso guia de contribuição e código de conduta antes de enviar.' },
    ],
  }} />;
}
