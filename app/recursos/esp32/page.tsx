import { ContentPage } from '@/components/landing/ContentPage';

export default function Page() {
  return <ContentPage content={{
    title: 'Quickstart ESP32',
    subtitle: 'Conecte um ESP32 à plataforma em menos de 10 minutos.',
    badge: 'Ferramentas',
    sections: [
      { heading: 'Pré-requisitos', body: 'ESP32 (qualquer variante), Arduino IDE ou PlatformIO, cabo USB, e uma conta gratuita na plataforma.' },
      { heading: 'Passo 1: Instalar a biblioteca', body: 'Instale a biblioteca Arduino-IoT via Library Manager. Inclui exemplos para sensores comuns (DHT22, DS18B20, BMP280).' },
      { heading: 'Passo 2: Provisionar', body: 'Gere credenciais no dashboard, cole no sketch, e faça upload. O dispositivo aparece automaticamente no painel.' },
      { heading: 'Passo 3: Visualizar', body: 'Crie um dashboard, adicione widgets e veja os dados do sensor em tempo real.' },
    ],
    cta: { text: 'Começar agora', href: '/login' },
  }} />;
}
