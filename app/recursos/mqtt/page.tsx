import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Guia MQTT',
    subtitle: 'Aprenda a usar o broker MQTT dedicado da plataforma com seus dispositivos Arduino e ESP32.',
    badge: 'Ferramentas',
    sections: [
      { heading: 'Conexão', body: 'Broker compatível com MQTT 5.0. TLS obrigatório em todas as conexões. Client ID prefix configurável por organização.' },
      { heading: 'Tópicos', body: 'Estrutura hierárquica: sensores/{zona}/{tipo}, atuadores/{id}/comando, status/{dispositivo}/online. QoS 0-2 suportado.' },
      { heading: 'Segurança', body: 'Credenciais por dispositivo com escopo de tópicos. Revogação instantânea. Logs de auditoria de todas as conexões.' },
    ],
    cta: { text: 'Ver MQTT', href: '/dashboard/mqtt' },
  }} />;
}
