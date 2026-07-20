'use client';
import { useEffect, useRef } from 'react';
import anime from 'animejs';

/**
 * useDashPageAnim — animates [data-dash-anim] children on mount.
 * Returns a ref to attach to the page root.
 */
export function useDashPageAnim<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;
    const targets = ref.current.querySelectorAll('[data-dash-anim]');
    targets.forEach((el) => { (el as HTMLElement).style.opacity = '0'; });
    anime({
      targets,
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 700,
      delay: anime.stagger(50),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  return ref;
}
