'use client';

import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface ContentSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface PageContent {
  title: string;
  subtitle: string;
  badge: string;
  sections: ContentSection[];
  cta?: { text: string; href: string };
}

export function ContentPage({ content }: { content: PageContent }) {
  return (
    <>
      <Navbar />
      <div className="pt-32 pb-20 bg-white min-h-screen">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#e4e7ed] bg-white text-[12.5px] font-medium text-[#4a5066] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00b4a6] animate-pulse-dot" />
              {content.badge}
            </div>
            <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-medium tracking-[-0.03em] leading-[1.1] text-[#0a0a0f]">
              {content.title}
            </h1>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#4a5066] max-w-2xl">
              {content.subtitle}
            </p>

            <div className="mt-12 space-y-12">
              {content.sections.map((section, i) => (
                <div key={i}>
                  <h2 className="text-[22px] font-medium tracking-tight text-[#0a0a0f] mb-3">{section.heading}</h2>
                  <p className="text-[15px] leading-[1.7] text-[#4a5066]">{section.body}</p>
                  {section.bullets && (
                    <ul className="mt-4 space-y-2">
                      {section.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2 text-[14px] text-[#4a5066]">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00b4a6] shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {content.cta && (
              <div className="mt-16 rounded-2xl bg-[#0a0a0f] p-8 text-center">
                <h3 className="text-[22px] font-medium text-white mb-2">Pronto para começar?</h3>
                <p className="text-white/60 text-[14px] mb-6">Junte-se a milhares de engenheiros que já usam a plataforma.</p>
                <Link href={content.cta.href} className="btn-primary inline-flex">
                  {content.cta.text}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
