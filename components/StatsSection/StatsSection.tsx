'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './StatsSection.module.css';

interface Stat {
  prefix?: string;
  value: string;
  suffix?: string;
  label: string;
  description: string;
}

const STATS: Stat[] = [
  {
    value: '24/7',
    label: 'Disponibilidad',
    description: 'Tu negocio nunca duerme',
  },
  {
    prefix: '-',
    value: '80%',
    label: 'Tiempo de respuesta',
    description: 'Menos espera, más conversiones',
  },
  {
    prefix: '+',
    value: '3×',
    label: 'Tasa de conversión',
    description: 'Más leads convertidos en clientes',
  },
  {
    value: '0',
    label: 'Personal extra',
    description: 'Escalá sin sumar estructura',
  },
];

export default function StatsSection(): React.ReactElement {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.line} aria-hidden="true" />
      <div className={styles.grid}>
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={styles.stat}
            style={{ '--delay': `${i * 120}ms` } as React.CSSProperties}
          >
            <div className={styles.number}>
              {stat.prefix && <span className={styles.prefix}>{stat.prefix}</span>}
              <span className={styles.value}>{stat.value}</span>
            </div>
            <div className={styles.label}>{stat.label}</div>
            <div className={styles.desc}>{stat.description}</div>
          </div>
        ))}
      </div>
      <div className={styles.line} aria-hidden="true" />
    </section>
  );
}
