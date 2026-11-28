import { useEffect } from 'react';
import { DiscLetter } from '../types/disc';

export const DISC_PALETTE_LIGHT: Record<DiscLetter, string> = {
  D: '#f0414a',
  I: '#e8a500',
  S: '#12b886',
  C: '#2f80ed',
};

export const DISC_PALETTE_DARK: Record<DiscLetter, string> = {
  D: '#ff5a5f',
  I: '#ffc233',
  S: '#2ee59d',
  C: '#4da3ff',
};

export function getDiscColor(letter: DiscLetter, theme: 'light' | 'dark' = 'light'): string {
  return theme === 'dark' ? DISC_PALETTE_DARK[letter] : DISC_PALETTE_LIGHT[letter];
}

/**
 * Triggers a celebratory particle burst on the #fx canvas.
 */
export function burst(color: string = '#6d4aff', origin?: { x?: number; y?: number }) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.dispatchEvent(
    new CustomEvent('disc-fx-burst', {
      detail: { color, x: origin?.x, y: origin?.y },
    })
  );
}

/**
 * Activates scroll reveal (.rv -> .rv.on) and subtle 3D pointer tilt (.tilt)
 * whenever the active view changes.
 */
export function useVisualEffects(deps: unknown[]) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rvNodes = Array.from(document.querySelectorAll<HTMLElement>('.rv'));

    let observer: IntersectionObserver | null = null;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      rvNodes.forEach((el) => el.classList.add('on'));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('on');
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );

      rvNodes.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add('on');
        } else {
          observer?.observe(el);
        }
      });
    }

    // Subtle 3D tilt on desktop pointers
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const tiltCleanups: Array<() => void> = [];

    if (!reducedMotion && !isCoarsePointer) {
      const tiltNodes = Array.from(document.querySelectorAll<HTMLElement>('.tilt'));
      tiltNodes.forEach((el) => {
        const handleMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          const rotY = x * 7;
          const rotX = -y * 7;
          el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-2px)`;
        };
        const handleLeave = () => {
          el.style.transform = '';
        };
        el.addEventListener('mousemove', handleMove);
        el.addEventListener('mouseleave', handleLeave);
        tiltCleanups.push(() => {
          el.removeEventListener('mousemove', handleMove);
          el.removeEventListener('mouseleave', handleLeave);
          el.style.transform = '';
        });
      });
    }

    return () => {
      observer?.disconnect();
      tiltCleanups.forEach((fn) => fn());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
