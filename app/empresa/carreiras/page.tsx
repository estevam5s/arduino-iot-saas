import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Carreiras',
    subtitle: 'Junte-se a uma equipe que constrói infraestrutura para a próxima geração de IoT.',
    badge: 'Empresa',
    sections: [
      { heading: 'Cultura', body: 'Remoto-first, assíncrono por padrão, e obcecado por qualidade técnica. Reuniões são a exceção, não a regra.' },
      { heading: 'Vagas abertas', body: 'Engenheiro de Plataforma Sênior, Engenheiro de Dados, e Designer de Produto. Veja detalhes e aplique no link abaixo.' },
      { heading: 'Benefícios', body: 'Equity, flexibilidade total, orçamento de aprendizado, e hardware à vontade para projetos pessoais.' },
    ],
    cta: { text: 'Ver vagas', href: '/empresa/contato' },
  }} />;
}
