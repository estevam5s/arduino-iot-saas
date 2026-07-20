import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Biblioteca Arduino',
    subtitle: 'SDK oficial para Arduino e ESP32 com suporte a sensores, atuadores e OTA.',
    badge: 'Ferramentas',
    sections: [
      { heading: 'Instalação', body: 'Disponível no Library Manager do Arduino IDE. Compatível com Uno, Mega, Nano, ESP32, ESP8266 e ESP32-S3.' },
      { heading: 'Recursos', body: 'Conexão automática ao broker, reconexão com backoff, buffer de telemetria offline, e OTA seguro para ESP32.' },
      { heading: 'Exemplos', body: 'Mais de 30 exemplos incluídos: leitura de sensores, controle de atuadores, automações locais e provisionamento.' },
    ],
  }} />;
}
