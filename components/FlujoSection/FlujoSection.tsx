'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Zap, ArrowRight, CheckCircle } from 'lucide-react';
import styles from './FlujoSection.module.css';

const FLUJO_TRADICIONAL = [
  'Publicidad',
  'Consulta',
  'Recepcionista',
  'Respuesta',
  'Agenda',
  'Venta',
];

const FALLAS = [
  'Horarios limitados',
  'Dependencia humana',
  'Saturación en picos',
  'Errores manuales',
];

const FLUJO_NEXTIA = [
  'Publicidad',
  'Consulta',
  'Nextia Assistant',
  'Turno Confirmado',
];

const CAPACIDADES = [
  'Respuesta inmediata (segundos)',
  'Atención ininterrumpida 24/7',
  'Gestión autónoma de turnos',
  'Calificación inteligente de leads',
  'Derivación humana solo en casos complejos',
];

export default function FlujoSection(): React.ReactElement {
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
      id="flujo"
      ref={ref}
      className={`${styles.section} ${visible ? styles.visible : ''}`}
    >
      <div className={styles.header}>
        <span className={styles.eyebrow}>Cómo funciona</span>
        <h2 className={styles.title}>
          Del flujo manual al flujo{' '}
          <span className={styles.accent}>automatizado</span>
        </h2>
        <p className={styles.subtitle}>
          Un solo cambio en la operación elimina todos los puntos de falla.
        </p>
      </div>

      <div className={styles.compare}>
        {/* ── Tradicional ─────────────────────────────────── */}
        <div className={styles.panel} data-variant="bad">
          <div className={styles.panelHeader}>
            <AlertTriangle size={16} strokeWidth={2} className={styles.panelIcon} />
            <span className={styles.panelTitle}>Flujo tradicional</span>
          </div>

          <div className={styles.flow}>
            {FLUJO_TRADICIONAL.map((step, i) => (
              <div key={step} className={styles.flowRow}>
                <div className={styles.flowStep} data-variant="bad">
                  <span className={styles.flowStepNum}>{i + 1}</span>
                  <span className={styles.flowStepLabel}>{step}</span>
                </div>
                {i < FLUJO_TRADICIONAL.length - 1 && (
                  <ArrowRight
                    size={14}
                    strokeWidth={2}
                    className={styles.flowArrow}
                  />
                )}
              </div>
            ))}
          </div>

          <div className={styles.failuresTitle}>
            <AlertTriangle size={12} strokeWidth={2} />
            Puntos de falla
          </div>
          <ul className={styles.failureList}>
            {FALLAS.map((f) => (
              <li key={f} className={styles.failureItem}>
                <span className={styles.failureDot} />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* ── vs ───────────────────────────────────────────── */}
        <div className={styles.vsColumn} aria-hidden="true">
          <span className={styles.vs}>vs</span>
        </div>

        {/* ── Nextia ──────────────────────────────────────── */}
        <div className={styles.panel} data-variant="good">
          <div className={styles.panelHeader}>
            <Zap size={16} strokeWidth={2} className={styles.panelIconGood} />
            <span className={styles.panelTitleGood}>Flujo con Nextia</span>
          </div>

          <div className={styles.flow}>
            {FLUJO_NEXTIA.map((step, i) => (
              <div key={step} className={styles.flowRow}>
                <div
                  className={styles.flowStep}
                  data-variant={step === 'Nextia Assistant' ? 'nextia' : 'good'}
                >
                  <span className={styles.flowStepNum}>{i + 1}</span>
                  <span className={styles.flowStepLabel}>{step}</span>
                </div>
                {i < FLUJO_NEXTIA.length - 1 && (
                  <ArrowRight
                    size={14}
                    strokeWidth={2}
                    className={styles.flowArrowGood}
                  />
                )}
              </div>
            ))}
          </div>

          <div className={styles.capTitle}>
            <CheckCircle size={12} strokeWidth={2} />
            Capacidades core
          </div>
          <ul className={styles.capList}>
            {CAPACIDADES.map((c) => (
              <li key={c} className={styles.capItem}>
                <CheckCircle size={13} strokeWidth={2.5} className={styles.capCheck} />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
