'use client';

import { useEffect, useRef, useState } from 'react';
import { MessageSquare, Clock, TrendingDown, UserX, Flame } from 'lucide-react';
import styles from './ProblemaSection.module.css';

const PROBLEMAS = [
  { icon: MessageSquare, label: 'Los mensajes se acumulan.' },
  { icon: Clock, label: 'Los tiempos de respuesta aumentan.' },
  { icon: TrendingDown, label: 'Se pierden oportunidades.' },
  { icon: UserX, label: 'Los clientes abandonan la conversación.' },
  { icon: Flame, label: 'El equipo se satura.' },
];

export default function ProblemaSection(): React.ReactElement {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="problema"
      ref={ref}
      className={`${styles.section} ${visible ? styles.visible : ''}`}
    >
      <div className={styles.inner}>
        {/* Left — context text */}
        <div className={styles.left}>
          <span className={styles.eyebrow}>El problema</span>
          <h2 className={styles.title}>
            La mayoría de los negocios invierten para{' '}
            <span className={styles.accent}>generar consultas.</span>
            <br />
            Pero después ocurre esto:
          </h2>
          <p className={styles.insight}>
            El problema no es generar leads.
            <br />
            <strong>El problema es gestionarlos correctamente.</strong>
          </p>
        </div>

        {/* Right — pain point cards */}
        <div className={styles.right}>
          {PROBLEMAS.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.label}
                className={styles.card}
                style={{ '--delay': `${i * 90}ms` } as React.CSSProperties}
              >
                <span className={styles.cardIcon}>
                  <Icon size={16} strokeWidth={2} />
                </span>
                <span className={styles.cardLabel}>{p.label}</span>
                <span className={styles.cardLine} aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
