import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Energia solar',
    subtitle: 'Monitore inversores, produção e consumo em usinas fotovoltaicas de qualquer porte.',
    badge: 'Soluções',
    sections: [
      { heading: 'Inversores', body: 'Conecte inversores de qualquer fabricante via Modbus ou API. Veja produção em tempo real e histórico por período.' },
      { heading: 'Consumo', body: 'Medidores conectados ao ESP32 com análise de consumo por circuito e detecção de anomalias.' },
      { heading: 'Alertas', body: 'Receba alertas quando a produção cair abaixo do esperado ou quando houver falha em um string.' },
    ],
    cta: { text: 'Ver caso Tessera Energy', href: '/recursos/estudos-de-caso' },
  }} />;
}
