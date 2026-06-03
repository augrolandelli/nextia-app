'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  siWhatsapp,
  siInstagram,
  siFacebook,
  siN8n,
  siSupabase,
  siCalendly,
  siGooglecalendar,
  siHubspot,
} from 'simple-icons';
import styles from './IntegracionesSection.module.css';

interface SimpleIconItem {
  type: 'simple';
  name: string;
  icon: { path: string; hex: string };
}

interface ImageItem {
  type: 'image';
  name: string;
  src: string;
}

interface CustomSvgItem {
  type: 'custom';
  name: string;
  hex: string;
  svg: React.ReactElement;
}

type IntegrationItem = SimpleIconItem | ImageItem | CustomSvgItem;

/* Excel custom SVG path (Microsoft Excel green X mark) */
const ExcelSvg = (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-label="Excel">
    <path d="M21.17 1.5H7.83C7.09 1.5 6.5 2.09 6.5 2.83V6H2.83C2.09 6 1.5 6.59 1.5 7.33v9.34C1.5 17.41 2.09 18 2.83 18H6.5v3.17c0 .74.59 1.33 1.33 1.33h13.34c.74 0 1.33-.59 1.33-1.33V2.83c0-.74-.59-1.33-1.33-1.33zM2.83 7.5H6.5v9H2.83V7.5zM8 21.17V18h6.5v-1.5H8V7.5h12.67v13.67H8zM9.26 10l1.49 2.24L12.26 10H14l-2.12 3 2.17 3.01h-1.75l-1.53-2.28L9.28 16H7.52l2.19-3.01L7.54 10h1.72z" />
  </svg>
);

const INTEGRACIONES: IntegrationItem[] = [
  { type: 'simple', name: 'WhatsApp',       icon: siWhatsapp       },
  { type: 'simple', name: 'Instagram',      icon: siInstagram      },
  { type: 'simple', name: 'Facebook',       icon: siFacebook       },
  { type: 'simple', name: 'n8n',            icon: siN8n            },
  { type: 'image',  name: 'Nextia Bot',     src: '/images/robotito.png' },
  { type: 'simple', name: 'Supabase',       icon: siSupabase       },
  { type: 'simple', name: 'Calendly',       icon: siCalendly       },
  { type: 'simple', name: 'Google Calendar',icon: siGooglecalendar },
  { type: 'custom', name: 'Excel',          hex: '217346', svg: ExcelSvg },
  { type: 'simple', name: 'CRM',            icon: siHubspot        },
];

/* duplicate for seamless infinite scroll */
const TRACK = [...INTEGRACIONES, ...INTEGRACIONES];

export default function IntegracionesSection(): React.ReactElement {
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
      id="integraciones"
      ref={ref}
      className={`${styles.section} ${visible ? styles.visible : ''}`}
    >
      <div className={styles.header}>
        <span className={styles.eyebrow}>Integraciones</span>
      </div>

      {/* Carousel */}
      <div className={styles.carouselWrapper}>
        <div className={styles.track}>
          {TRACK.map((item, i) => {
            const brandColor =
              item.type === 'simple' ? `#${item.icon.hex}`
              : item.type === 'custom' ? `#${item.hex}`
              : 'var(--color-sky)';

            return (
              <div
                key={`${item.name}-${i}`}
                className={styles.card}
                style={{ '--brand-color': brandColor } as React.CSSProperties}
              >
                {item.type === 'simple' && (
                  <svg
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    className={styles.logo}
                    aria-label={item.name}
                  >
                    <path d={item.icon.path} />
                  </svg>
                )}

                {item.type === 'image' && (
                  <div className={styles.logoImage}>
                    <Image
                      src={item.src}
                      alt={item.name}
                      width={40}
                      height={40}
                      className={styles.robotito}
                    />
                  </div>
                )}

                {item.type === 'custom' && (
                  <div className={styles.logoCustom}>
                    {item.svg}
                  </div>
                )}

                <span className={styles.name}>{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      <p className={styles.note}>
        ¿Usás un sistema distinto?{' '}
        <strong>Lo evaluamos durante el diagnóstico.</strong>
      </p>
    </section>
  );
}
