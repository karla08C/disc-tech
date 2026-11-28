import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  l: number;
  maxL: number;
  color: string;
}

interface BurstDetail {
  color?: string;
  x?: number;
  y?: number;
}

export const AmbientLayer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cx = canvas.getContext('2d');
    if (!cx) return;

    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);
    let rafId: number | null = null;
    const particles: Particle[] = [];

    const handleResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    const tick = () => {
      cx.clearRect(0, 0, W, H);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.25;
        p.l -= 1;

        if (p.l <= 0) {
          particles.splice(i, 1);
          continue;
        }

        cx.fillStyle = p.color;
        cx.globalAlpha = Math.max(p.l / p.maxL, 0);
        cx.beginPath();
        cx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        cx.fill();
      }
      cx.globalAlpha = 1;

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handleBurst = (event: Event) => {
      const custom = event as CustomEvent<BurstDetail>;
      const color = custom.detail?.color || '#6d4aff';
      const originX = typeof custom.detail?.x === 'number' ? custom.detail.x : W / 2;
      const originY = typeof custom.detail?.y === 'number' ? custom.detail.y : H / 2.4;

      for (let i = 0; i < 60; i++) {
        particles.push({
          x: originX,
          y: originY,
          vx: (Math.random() - 0.5) * 14,
          vy: (Math.random() - 0.8) * 12,
          r: Math.random() * 3 + 1,
          l: 70,
          maxL: 70,
          color,
        });
      }

      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('disc-fx-burst', handleBurst);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('disc-fx-burst', handleBurst);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <>
      <div className="aurora no-print" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <canvas id="fx" ref={canvasRef} className="no-print" aria-hidden="true" />
    </>
  );
};
