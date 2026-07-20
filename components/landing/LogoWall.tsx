'use client';

const logos = [
  'Nexora Labs', 'Helix Robotics', 'Verdant Farms', 'Tessera Energy',
  'Polaris IoT', 'Foundry Works', 'Cobalt Systems', 'Meridian Tech',
];

export default function LogoWall() {
  return (
    <section className="py-14 border-y border-[#eff1f5] bg-[#fafbfc]">
      <div className="container-wide">
        <p className="text-center text-[12px] font-medium uppercase tracking-[0.12em] text-[#9ca3af] mb-8">
          Usado por equipes de engenharia em
        </p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="flex gap-12 animate-marquee" style={{ ['--duration' as string]: '45s', ['--gap' as string]: '48px' }}>
            {[...logos, ...logos].map((logo, i) => (
              <div key={i} className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
                <div className="w-6 h-6 rounded-md bg-[#0a0a0f]/8 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-sm bg-[#0a0a0f]/30" />
                </div>
                <span className="text-[15px] font-medium tracking-tight text-[#6b7280]">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
