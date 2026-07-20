import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Comunidade',
    subtitle: 'Junte-se a milhares de engenheiros de IoT compartilhando projetos, dúvidas e soluções.',
    badge: 'Comunidade',
    sections: [
      { heading: 'Fórum', body: 'Discussões técnicas, projetos open-source e suporte peer-to-peer. Mais de 12.000 membros ativos.' },
      { heading: 'Discord', body: 'Canais em tempo real para discussão rápida, eventos e lives com a equipe de engenharia.' },
      { heading: 'GitHub', body: 'Bibliotecas oficiais, exemplos de código e templates de projeto. Contribuições bem-vindas.' },
    ],
  }} />;
}
