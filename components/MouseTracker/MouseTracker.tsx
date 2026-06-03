'use client';

import { useEffect } from 'react';

/**
 * Invisible client component — mounts once in the root layout.
 * Tracks pointer position and writes it to two sets of CSS custom properties:
 *
 *   --mouse-x / --mouse-y   → percentage strings (e.g. "42.50%")
 *                              used by the body background radial-gradient
 *
 *   --x / --y               → raw pixel values (e.g. "840")
 *   --xp / --yp             → normalised 0-1 values
 *                              used by GlowCard's data-glow spotlight
 *
 * All vars are set on :root so every CSS rule and every component
 * that inherits from it can react to cursor movement.
 */
export default function MouseTracker(): null {
  useEffect(() => {
    const root = document.documentElement;

    const onMove = (e: PointerEvent): void => {
      const x  = e.clientX;
      const y  = e.clientY;
      const xp = (x / window.innerWidth);
      const yp = (y / window.innerHeight);

      root.style.setProperty('--mouse-x',  `${(xp * 100).toFixed(2)}%`);
      root.style.setProperty('--mouse-y',  `${(yp * 100).toFixed(2)}%`);
      root.style.setProperty('--x',  x.toFixed(2));
      root.style.setProperty('--xp', xp.toFixed(2));
      root.style.setProperty('--y',  y.toFixed(2));
      root.style.setProperty('--yp', yp.toFixed(2));
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return null;
}
