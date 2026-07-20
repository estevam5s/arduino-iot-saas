import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Blog',
    subtitle: 'Tutoriais técnicos, estudos de caso e novidades sobre IoT, Arduino e ESP32.',
    badge: 'Comunidade',
    sections: [
      { heading: 'Artigos recentes', body: 'Publicamos semanalmente guias sobre MQTT, automação industrial, agricultura inteligente e melhores práticas de segurança em IoT.' },
      { heading: 'Séries', body: 'Acompanhe séries como "Do protótipo à produção", "Segurança em IoT" e "Otimização de bateria em ESP32".' },
    ],
    cta: { text: 'Ler artigos', href: '/login' },
  }} />;
}
