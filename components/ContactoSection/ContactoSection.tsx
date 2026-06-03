'use client';

import { useEffect, useRef, useState } from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import styles from './ContactoSection.module.css';

const WHATSAPP_MSG = encodeURIComponent(
  'Hola Nextia, quiero automatizar la atención de mi negocio. Me interesa agendar una demo.'
);
const WHATSAPP_URL = `https://wa.me/5491100000000?text=${WHATSAPP_MSG}`;

export default function ContactoSection(): React.ReactElement {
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
    <section id="contacto" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgGlow1} />
        <div className={styles.bgGlow2} />
      </div>

      <div className={styles.content}>
        <span className={styles.eyebrow}>Empezá hoy</span>
        <h2 className={styles.title}>
          Tu negocio puede atender{' '}
          <span className={styles.accent}>ahora mismo</span>
        </h2>
        <p className={styles.subtitle}>
          Una demo de 30 minutos es suficiente para ver el asistente en acción
          con los casos reales de tu industria.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
        >
          <MessageCircle size={20} strokeWidth={2} className={styles.ctaIcon} />
          <span>Quiero automatizar mi negocio</span>
          <ArrowUpRight size={18} strokeWidth={2.5} className={styles.ctaArrow} />
        </a>

        <p className={styles.fine}>
          Sin compromiso · Respuesta en menos de 24 horas
        </p>
      </div>
    </section>
  );
}
