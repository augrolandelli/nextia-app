'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import styles from './GlobalStarfield.module.css';

interface StarData {
  topPct: number;
  leftPct: number;
  size: number;
  delay: number;
  duration: number;
}

interface StarProps extends StarData {
  mouseX: number | null;
  mouseY: number | null;
}

function Star({ topPct, leftPct, size, delay, duration, mouseX, mouseY }: StarProps) {
  const springCfg = { stiffness: 70, damping: 18, mass: 0.08 };
  const springX = useSpring(0, springCfg);
  const springY = useSpring(0, springCfg);

  useEffect(() => {
    if (mouseX === null || mouseY === null) {
      springX.set(0);
      springY.set(0);
      return;
    }

    const starX = (leftPct / 100) * window.innerWidth;
    const starY = (topPct  / 100) * window.innerHeight;
    const dx    = mouseX - starX;
    const dy    = mouseY - starY;
    const dist  = Math.sqrt(dx * dx + dy * dy);
    const RADIUS = 380;

    if (dist < RADIUS) {
      const force = (1 - dist / RADIUS) * 0.45;
      springX.set(dx * force);
      springY.set(dy * force);
    } else {
      springX.set(0);
      springY.set(0);
    }
  }, [mouseX, mouseY, leftPct, topPct, springX, springY]);

  return (
    <motion.div
      className={styles.star}
      style={{
        top:    `${topPct}%`,
        left:   `${leftPct}%`,
        width:  size,
        height: size,
        x: springX,
        y: springY,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.85, 0] }}
      transition={{ duration, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

export default function GlobalStarfield(): React.ReactElement {
  const [stars, setStars] = useState<StarData[]>([]);

  useEffect(() => {
    setStars(
      Array.from({ length: 280 }, () => ({
        topPct:   Math.random() * 100,
        leftPct:  Math.random() * 100,
        size:     0.8 + Math.random() * 2,
        delay:    Math.random() * 6,
        duration: 2.5 + Math.random() * 4,
      }))
    );
  }, []);

  const [mouseX, setMouseX] = useState<number | null>(null);
  const [mouseY, setMouseY] = useState<number | null>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent): void => {
      setMouseX(e.clientX);
      setMouseY(e.clientY);
    };
    const onLeave = (): void => {
      setMouseX(null);
      setMouseY(null);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className={styles.canvas} aria-hidden="true">
      {stars.map((s, i) => (
        <Star key={i} {...s} mouseX={mouseX} mouseY={mouseY} />
      ))}
    </div>
  );
}
