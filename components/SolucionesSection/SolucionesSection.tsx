'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Clock,
  MapPin,
  HelpCircle,
  RefreshCw,
  CalendarCheck,
  RotateCcw,
  XCircle,
  Activity,
  DollarSign,
  Tag,
  Megaphone,
  UserCheck,
} from 'lucide-react';
import styles from './SolucionesSection.module.css';

interface CapacidadItem {
  icon: React.ElementType;
  label: string;
}

interface CapacidadGroup {
  title: string;
  color: string;
  items: CapacidadItem[];
}

const CAPACIDADES: CapacidadGroup[] = [
  {
    title: 'Soporte',
    color: 'sky',
    items: [
      { icon: Clock, label: 'Horarios de atención' },
      { icon: MapPin, label: 'Ubicación y acceso' },
      { icon: HelpCircle, label: 'Preguntas frecuentes' },
      { icon: RefreshCw, label: 'Seguimiento y recontacto' },
    ],
  },
  {
    title: 'Operaciones',
    color: 'blue',
    items: [
      { icon: CalendarCheck, label: 'Reservas automáticas' },
      { icon: RotateCcw, label: 'Reprogramaciones' },
      { icon: XCircle, label: 'Cancelaciones' },
      { icon: Activity, label: 'Disponibilidad en tiempo real' },
    ],
  },
  {
    title: 'Ventas',
    color: 'indigo',
    items: [
      { icon: DollarSign, label: 'Precios y presupuestos' },
      { icon: Tag, label: 'Servicios y planes' },
      { icon: Megaphone, label: 'Promociones activas' },
      { icon: UserCheck, label: 'Calificación de leads' },
    ],
  },
];

export default function SolucionesSection(): React.ReactElement {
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
    <section id="soluciones" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>Capacidades</span>
        <h2 className={styles.title}>
          Un integrante más de tu{' '}
          <span className={styles.accent}>equipo</span>
        </h2>
        <p className={styles.subtitle}>
          Entrenado para resolver cada consulta sin intervención humana.
        </p>
      </div>

      <div className={styles.grid}>
        {CAPACIDADES.map((group, gi) => (
          <div
            key={group.title}
            className={`${styles.group} ${styles[`group_${group.color}`]}`}
            style={{ '--delay': `${gi * 120}ms` } as React.CSSProperties}
          >
            <div className={styles.groupHeader}>
              <span className={`${styles.groupTitle} ${styles[`groupTitle_${group.color}`]}`}>
                {group.title}
              </span>
            </div>
            <ul className={styles.itemList}>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className={styles.item}>
                    <span className={`${styles.itemIcon} ${styles[`itemIcon_${group.color}`]}`}>
                      <Icon size={14} strokeWidth={2} />
                    </span>
                    <span className={styles.itemLabel}>{item.label}</span>
                  </li>
                );
              })}
            </ul>
            <div className={styles.groupGlow} aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}
