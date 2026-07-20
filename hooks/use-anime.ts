'use client';
import { useEffect } from 'react';
import anime from 'animejs';

/**
 * useAnimeScroll — anime.js-powered scroll reveal + parallax.
 * Targets elements with [data-anime] attributes:
 *   data-anime="reveal"      — fade + translateY
 *   data-anime="reveal-left" — fade + translateX from left
 *   data-anime="reveal-right"— fade + translateX from right
 *   data-anime="scale"       — fade + scale up
 *   data-anime="parallax"    — translateY based on scroll position
 *   data-anime-delay="200"   — stagger delay in ms
 */
export function useAnimeScroll() {
  useEffect(() => {
    const revealEls = document.querySelectorAll('[data-anime="reveal"], [data-anime="reveal-left"], [data-anime="reveal-right"], [data-anime="scale"]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = parseInt(el.dataset.animeDelay || '0', 10);
          const type = el.dataset.anime;

          let translateX = 0;
          let translateY = 40;
          let scale = 1;

          if (type === 'reveal-left') { translateX = -40; translateY = 0; }
          if (type === 'reveal-right') { translateX = 40; translateY = 0; }
          if (type === 'scale') { translateY = 24; scale = 0.92; }

          anime({
            targets: el,
            opacity: [0, 1],
            translateX: [translateX, 0],
            translateY: [translateY, 0],
            scale: [scale, 1],
            duration: 900,
            delay,
            easing: 'cubicBezier(0.16, 1, 0.3, 1)',
            complete: () => observer.unobserve(el),
          });
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );

    revealEls.forEach((el) => {
      (el as HTMLElement).style.opacity = '0';
      observer.observe(el);
    });

    // Parallax
    const parallaxEls = document.querySelectorAll('[data-anime="parallax"]');
    const onScroll = () => {
      parallaxEls.forEach((el) => {
        const htmlEl = el as HTMLElement;
        const speed = parseFloat(htmlEl.dataset.animeSpeed || '0.15');
        const rect = htmlEl.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
        htmlEl.style.transform = `translateY(${-offset}px)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
}

/**
 * useAnimeLoad — plays a timeline on mount for hero elements.
 * Targets elements with [data-anime-load] attributes.
 */
export function useAnimeLoad() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-anime-load]');
    if (!els.length) return;

    const targets = Array.from(els) as HTMLElement[];
    targets.forEach((el) => { el.style.opacity = '0'; });

    anime.timeline({
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    })
      .add({
        targets: targets,
        opacity: [0, 1],
        translateY: [30, 0],
        scale: [0.96, 1],
        duration: 1000,
        delay: anime.stagger(120),
      });
  }, []);
}
