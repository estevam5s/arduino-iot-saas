import { ContentPage, PageContent } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Dashboard em tempo real',
    subtitle: 'Visualize todos os seus dispositivos, sensores e atuadores em um único painel. Atualizações ao vivo via WebSocket com latência média de 120ms.',
    badge: 'Recursos',
    sections: [
      { heading: 'Visão consolidada', body: 'Acompanhe milhares de dispositivos em tempo real, agrupados por localização, tipo ou projeto. Filtros e busca instantânea ajudam a encontrar qualquer dispositivo em segundos.' },
      { heading: 'Métricas ao vivo', body: 'Temperatura, umidade, consumo, CO₂ e qualquer sensor conectado — atualizados continuamente sem recarregar a página. Gráficos SVG animados com histórico滚动.' },
      { heading: 'Mapa de dispositivos', body: 'Visualização geográfica com pins de status para frotas distribuídas em múltiplas localidades.' },
    ],
    cta: { text: 'Ver dashboard', href: '/dashboard' },
  }} />;
}
