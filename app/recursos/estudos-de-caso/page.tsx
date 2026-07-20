import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Estudos de caso',
    subtitle: 'Veja como empresas usam a plataforma para resolver desafios reais de IoT.',
    badge: 'Comunidade',
    sections: [
      { heading: 'Verdant Farms', body: 'Reduziu 40% o desperdício de água em estufas com automação de irrigação baseada em sensores de umidade do solo.' },
      { heading: 'Tessera Energy', body: 'Coordena 4.000+ inversores solares em três países com latência média de 120ms.' },
      { heading: 'Helix Robotics', body: 'Monitoramento de vibração em 47 fábricas com alertas preditivos e manutenção preventiva.' },
    ],
  }} />;
}
