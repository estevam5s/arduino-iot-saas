import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import ChatwootLoader from "./ChatwootLoader";
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://arduino-iot-dashboard.com'),
  title: 'Arduino IoT Dashboard — Professional IoT Management Platform',
  description:
    'Monitor, manage, and automate your Arduino and ESP32 devices in real time. MQTT, WebSockets, intelligent dashboards, and enterprise-grade security.',
  keywords: [
    'Arduino', 'IoT', 'ESP32', 'MQTT', 'WebSockets', 'IoT Dashboard',
    'Remote monitoring', 'Smart home', 'Industrial IoT', 'Raspberry Pi',
  ],
  openGraph: {
    title: 'Arduino IoT Dashboard',
    description: 'Professional IoT management platform for Arduino, ESP32, and Raspberry Pi.',
    type: 'website',
    url: 'https://arduino-iot-dashboard.com',
    images: [{ url: 'https://bolt.new/static/og_default.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arduino IoT Dashboard',
    description: 'Professional IoT management platform for Arduino and ESP32.',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
  robots: { index: true, follow: true },
  authors: [{ name: 'Arduino IoT Dashboard' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} overflow-x-hidden`}>{children}        <ChatwootLoader />
      </body>
    </html>
  );
}
