import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Educação',
    subtitle: 'Ensine IoT, sistemas embarcados e automação com uma plataforma profissional e gratuita.',
    badge: 'Soluções',
    sections: [
      { heading: 'Plano Education', body: 'Gratuito para instituições de ensino. Dispositivos ilimitados, dashboards colaborativos e suporte dedicado para professores.' },
      { heading: 'Curriculum', body: 'Material didático pronto: do blink ao dashboard em uma tarde. Inclui avaliação automática de exercícios.' },
      { heading: 'Projetos', body: 'Mais de 50 projetos guiados: estufa inteligente, estação meteorológica, robô seguidor de linha e mais.' },
    ],
    cta: { text: 'Solicitar plano Education', href: '/empresa/contato' },
  }} />;
}
