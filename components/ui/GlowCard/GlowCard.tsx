'use client';

import { useRef, ReactNode, CSSProperties } from 'react';
import styles from './GlowCard.module.css';

type GlowColor = 'blue' | 'purple' | 'green' | 'red' | 'orange';

interface GlowCardProps {
  children?: ReactNode;
  className?: string;
  glowColor?: GlowColor;
}

const glowColorMap: Record<GlowColor, { base: number; spread: number }> = {
  blue:   { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green:  { base: 120, spread: 200 },
  red:    { base: 0,   spread: 200 },
  orange: { base: 30,  spread: 200 },
};

/*
 * GlowCard — adapted from spotlight-card.tsx.
 *
 * The original used Tailwind utility classes for layout and Tailwind's
 * `shadow-*` / `backdrop-blur-*` shorthands. Those are rewritten here
 * as CSS Module classes and inline CSS custom properties so the project
 * stays on its CSS-Modules-only stack.
 *
 * All the spotlight / border-glow magic lives in inline CSS vars +
 * the injected <style> tag (data-glow pseudo-elements) — unchanged.
 *
 * Mouse coordinates (--x, --y, --xp, --yp) are written to :root by
 * <MouseTracker /> in the root layout, so the card automatically
 * reacts to the global cursor without needing its own listener.
 */
export function GlowCard({
  children,
  className = '',
  glowColor = 'blue',
}: GlowCardProps): React.ReactElement {
  const cardRef = useRef<HTMLDivElement>(null);
  const { base, spread } = glowColorMap[glowColor];

  /*
   * These inline CSS variables configure the spotlight size, color hue,
   * border thickness, and backdrop tint.
   * --x / --y / --xp / --yp come from :root (set by MouseTracker).
   */
  const cardVars = {
    '--base':     base,
    '--spread':   spread,
    '--radius':   '14',
    '--border':   '2',
    '--backdrop': 'hsl(0 0% 60% / 0.08)',
    '--backup-border': 'var(--backdrop)',
    '--size':     '220',
    '--outer':    '1',
    '--border-size':    'calc(var(--border, 2) * 1px)',
    '--spotlight-size': 'calc(var(--size, 150) * 1px)',
    '--hue': 'calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))',
    backgroundImage: `radial-gradient(
      var(--spotlight-size) var(--spotlight-size) at
      calc(var(--x, 0) * 1px)
      calc(var(--y, 0) * 1px),
      hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 70) * 1%) / var(--bg-spot-opacity, 0.12)),
      transparent
    )`,
    backgroundColor:    'var(--backdrop, transparent)',
    backgroundSize:     'calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))',
    backgroundPosition: '50% 50%',
    backgroundAttachment: 'fixed',
    border:   'var(--border-size) solid var(--backup-border)',
    position: 'relative' as const,
    touchAction: 'none'  as const,
  } as CSSProperties;

  /* Pseudo-element rules injected once — identical to the original */
  const pseudoCSS = `
    [data-glow]::before,
    [data-glow]::after {
      pointer-events: none;
      content: "";
      position: absolute;
      inset: calc(var(--border-size) * -1);
      border: var(--border-size) solid transparent;
      border-radius: calc(var(--radius) * 1px);
      background-attachment: fixed;
      background-size: calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)));
      background-repeat: no-repeat;
      background-position: 50% 50%;
      mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
      mask-clip: padding-box, border-box;
      mask-composite: intersect;
    }
    [data-glow]::before {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.75) calc(var(--spotlight-size) * 0.75) at
        calc(var(--x, 0) * 1px) calc(var(--y, 0) * 1px),
        hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 50) * 1%) / var(--border-spot-opacity, 1)),
        transparent 100%
      );
      filter: brightness(2);
    }
    [data-glow]::after {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.5) calc(var(--spotlight-size) * 0.5) at
        calc(var(--x, 0) * 1px) calc(var(--y, 0) * 1px),
        hsl(0 100% 100% / var(--border-light-opacity, 1)),
        transparent 100%
      );
    }
    [data-glow] [data-glow] {
      position: absolute;
      inset: 0;
      will-change: filter;
      opacity: var(--outer, 1);
      border-radius: calc(var(--radius) * 1px);
      border-width: calc(var(--border-size) * 20);
      filter: blur(calc(var(--border-size) * 10));
      background: none;
      pointer-events: none;
      border: none;
    }
    [data-glow] > [data-glow]::before {
      inset: -10px;
      border-width: 10px;
    }
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: pseudoCSS }} />
      <div
        ref={cardRef}
        data-glow
        style={cardVars}
        className={`${styles.card} ${className}`}
      >
        {/* inner glow layer — required by data-glow CSS */}
        <div data-glow className={styles.innerGlow} />
        {children}
      </div>
    </>
  );
}
