import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Sobre nós',
    subtitle: 'Construímos a plataforma que gostaríamos de ter tido quando começamos com IoT.',
    badge: 'Empresa',
    sections: [
      { heading: 'Nossa missão', body: 'Tornar a IoT profissional acessível a todo engenheiro — do hobista à empresa de energia que coordena milhares de inversores.' },
      { heading: 'Nossa história', body: 'Fundada em 2023 por engenheiros de sistemas embarcados que cansaram de ferramentas fragmentadas. Hoje processamos 2,4 milhões de pontos de telemetria por dia.' },
      { heading: 'Valores', body: 'Transparência técnica, segurança por padrão, e respeito pelo tempo do engenheiro. Sem dark patterns, sem lock-in.' },
    ],
  }} />;
}
