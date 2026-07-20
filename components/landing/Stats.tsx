'use client';

import Counter from './Counter';

const stats = [
  { value: 50000, suffix: '+', label: 'Dispositivos conectados', decimals: 0 },
  { value: 2.4, suffix: 'M', label: 'Pontos de dados por dia', decimals: 1 },
  { value: 99.99, suffix: '%', label: 'Disponibilidade SLA', decimals: 2 },
  { value: 120, suffix: 'ms', label: 'Latência média', decimals: 0 },
];

export default function Stats() {
  return (
    <section className="section-padding bg-[#0a0a0f] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[300px] bg-[#00b4a6]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-[#0066cc]/12 rounded-full blur-[120px] pointer-events-none" />
      <div className="container-wide relative">
        <div className="max-w-2xl" data-anime="reveal">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00b4a6]">Em números</span>
          <h2 className="text-display-lg mt-3 text-white">Confiança em escala</h2>
        </div>
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {stats.map((s, i) => (
            <div key={s.label} data-anime="reveal" data-anime-delay={i * 100}>
              <div className="text-stat-display font-medium tracking-tight text-white">
                <Counter end={s.value} suffix={s.suffix} decimals={s.decimals} />
              </div>
              <div className="mt-2 text-[13px] text-white/60 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
