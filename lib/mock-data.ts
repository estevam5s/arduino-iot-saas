// Mock data for dashboard pages

export const allDevices = [
  { id: 'DEV-001', name: 'ESP32-Estufa-A', type: 'ESP32', status: 'online', metric: '24,6°C', lastSeen: 'agora', location: 'Estufa A', firmware: 'v2.1.3' },
  { id: 'DEV-002', name: 'Arduino-Mega-Bomba', type: 'Mega 2560', status: 'online', metric: 'ON', lastSeen: 'agora', location: 'Irrigação', firmware: 'v1.8.0' },
  { id: 'DEV-003', name: 'ESP32-Solar-Array', type: 'ESP32-S3', status: 'syncing', metric: '2,4 kW', lastSeen: '2 min', location: 'Telhado', firmware: 'v3.0.1' },
  { id: 'DEV-004', name: 'ESP8266-Clima', type: 'ESP8266', status: 'online', metric: '1013 hPa', lastSeen: 'agora', location: 'Externo', firmware: 'v2.0.4' },
  { id: 'DEV-005', name: 'Arduino-Uno-Portão', type: 'Uno', status: 'offline', metric: '—', lastSeen: '1h 12min', location: 'Entrada', firmware: 'v1.2.0' },
  { id: 'DEV-006', name: 'ESP32-Robo-01', type: 'ESP32', status: 'online', metric: '85 RPM', lastSeen: 'agora', location: 'Linha 3', firmware: 'v2.1.3' },
  { id: 'DEV-007', name: 'ESP32-Tanque-Agua', type: 'ESP32', status: 'online', metric: '78%', lastSeen: 'agora', location: 'Subsolo', firmware: 'v2.1.3' },
  { id: 'DEV-008', name: 'Arduino-Nano-Lab', type: 'Nano', status: 'online', metric: '22,1°C', lastSeen: 'agora', location: 'Lab 2', firmware: 'v1.5.2' },
  { id: 'DEV-009', name: 'ESP32-Energia-Main', type: 'ESP32-S3', status: 'online', metric: '5,1 kW', lastSeen: 'agora', location: 'Quadro', firmware: 'v3.0.1' },
  { id: 'DEV-010', name: 'ESP8266-Porta-Lab', type: 'ESP8266', status: 'offline', metric: '—', lastSeen: '3h 45min', location: 'Lab 1', firmware: 'v2.0.1' },
];

export const sensors = [
  { id: 'S-01', name: 'Sensor Temperatura #1', type: 'DS18B20', device: 'ESP32-Estufa-A', value: '24,6°C', status: 'active' },
  { id: 'S-02', name: 'Sensor Umidade #1', type: 'DHT22', device: 'ESP32-Estufa-A', value: '68%', status: 'active' },
  { id: 'S-03', name: 'Sensor CO₂ #1', type: 'MQ-135', device: 'ESP32-Estufa-A', value: '412 ppm', status: 'active' },
  { id: 'S-04', name: 'Sensor Pressão', type: 'BMP280', device: 'ESP8266-Clima', value: '1013 hPa', status: 'active' },
  { id: 'S-05', name: 'Sensor Corrente', type: 'ACS712', device: 'ESP32-Energia-Main', value: '5,1 kW', status: 'active' },
  { id: 'S-06', name: 'Sensor Nível', type: 'HC-SR04', device: 'ESP32-Tanque-Agua', value: '78%', status: 'active' },
  { id: 'S-07', name: 'Sensor Vibração', type: 'SW-420', device: 'ESP32-Robo-01', value: '0,2 g', status: 'active' },
  { id: 'S-08', name: 'Sensor Luminosidade', type: 'LDR', device: 'Arduino-Nano-Lab', value: '450 lux', status: 'active' },
];

export const actuators = [
  { id: 'A-01', name: 'Bomba Irrigação 3', type: 'Relé', device: 'Arduino-Mega-Bomba', state: 'ON', status: 'active' },
  { id: 'A-02', name: 'Ventilador Estufa', type: 'PWM', device: 'ESP32-Estufa-A', state: '65%', status: 'active' },
  { id: 'A-03', name: 'Servo Portão', type: 'Servo', device: 'Arduino-Uno-Portão', state: 'Fechado', status: 'inactive' },
  { id: 'A-04', name: 'LED Linha 3', type: 'Digital', device: 'ESP32-Robo-01', state: 'ON', status: 'active' },
  { id: 'A-05', name: 'Válvula Tanque', type: 'Relé', device: 'ESP32-Tanque-Agua', state: 'OFF', status: 'active' },
];

export const automations = [
  { id: 'AUT-01', name: 'Resfriamento automático', trigger: 'temp > 28°C', action: 'Ligar ventilador + alertar', active: true, runs: 14 },
  { id: 'AUT-02', name: 'Irrigação noturna', trigger: 'horário = 22:00', action: 'Ligar bomba por 15min', active: true, runs: 7 },
  { id: 'AUT-03', name: 'Corte de energia', trigger: 'consumo > 8 kW', action: 'Desligar não-essenciais', active: true, runs: 2 },
  { id: 'AUT-04', name: 'Alerta bateria fraca', trigger: 'bateria < 15%', action: 'Notificar equipe', active: false, runs: 0 },
];

export const users = [
  { id: 'U-01', name: 'Mara Okonkwo', email: 'mara@verdant.com', role: 'Admin', status: 'active', lastSeen: 'agora' },
  { id: 'U-02', name: 'Lukas Berg', email: 'lukas@tessera.com', role: 'Engenheiro', status: 'active', lastSeen: '5 min' },
  { id: 'U-03', name: 'Priya Nair', email: 'priya@helix.com', role: 'Operador', status: 'active', lastSeen: '1 h' },
  { id: 'U-04', name: 'Daniel Voss', email: 'daniel@polaris.com', role: 'Visualizador', status: 'inactive', lastSeen: '3 dias' },
];

export const logs = [
  { time: '14:32:15', user: 'mara@verdant.com', action: 'Dispositivo atualizado', target: 'ESP32-Estufa-A', level: 'info' },
  { time: '14:28:03', user: 'system', action: 'Automação executada', target: 'Resfriamento automático', level: 'info' },
  { time: '14:15:42', user: 'lukas@tessera.com', action: 'Configuração alterada', target: 'MQTT broker', level: 'warning' },
  { time: '13:58:21', user: 'system', action: 'Dispositivo offline', target: 'Arduino-Uno-Portão', level: 'error' },
  { time: '13:45:10', user: 'priya@helix.com', action: 'Usuário convidado', target: 'daniel@polaris.com', level: 'info' },
  { time: '13:30:00', user: 'system', action: 'Backup concluído', target: 'Banco de dados', level: 'info' },
];
