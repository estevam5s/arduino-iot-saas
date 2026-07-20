import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Robótica',
    subtitle: 'Controle e monitore frotas de robôs industriais e educacionais com telemetria em tempo real.',
    badge: 'Soluções',
    sections: [
      { heading: 'Telemetria', body: 'Velocidade, torque, vibração e temperatura de cada robô em um único dashboard. Latência média de 120ms.' },
      { heading: 'Controle remoto', body: 'Envie comandos a atuadores via MQTT com QoS 2 para entrega garantida.' },
      { heading: 'Segurança', body: 'Parada de emergência remota com confirmação dupla e log de auditoria.' },
    ],
  }} />;
}
