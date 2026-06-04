'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MessageCircle } from 'lucide-react';
import styles from './PreciosSection.module.css';

/* ─── Plan data ──────────────────────────────────────────────────── */
const ASSISTANT_ITEMS = [
  'Consultoría inicial y diagnóstico',
  'Configuración completa del asistente',
  'Integración con WhatsApp, IG y Facebook',
  'Conexión con tu sistema de agenda',
  'Base de conocimiento personalizada',
  'Testing y puesta en producción',
];

const MAINTENANCE_ITEMS = [
  'Soporte técnico continuo',
  'Monitoreo del asistente 24/7',
  'Mejoras y ajustes mensuales',
  'Actualizaciones de IA incluidas',
];

const ENTERPRISE_ITEMS = [
  'Todo lo de Nextia Assistant',
  'Arquitectura multi-asistente',
  'Integraciones a medida (CRM, ERP)',
  'SLA con tiempo de respuesta garantizado',
  'Capacitación del equipo',
  'Account manager dedicado',
];

const WHATSAPP_MSG = encodeURIComponent(
  'Hola Nextia, quiero automatizar la atención de mi negocio. Me interesa agendar una demo.'
);
const WHATSAPP_URL = `https://wa.me/5491100000000?text=${WHATSAPP_MSG}`;

/* ─── Component ─────────────────────────────────────────────────── */
export default function PreciosSection(): React.ReactElement {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="precios"
      ref={sectionRef}
      className={`${styles.section} ${visible ? styles.visible : ''}`}
    >
      <div className={styles.header}>
        <span className={styles.eyebrow}>Planes</span>
        <h2 className={styles.title}>
          Nuestros <span className={styles.accent}>planes</span>
        </h2>
        <p className={styles.subtitle}>
          Elegí el plan que mejor se adapta a tu negocio.
        </p>
      </div>

      <div className={styles.arena}>
        <div className={styles.cards}>
          {/* ── Nextia Assistant ── */}
          <motion.div
            className={`${styles.card} ${styles.cardMain}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className={styles.popularBadge}>Más elegido</div>
            <div className={styles.cardInner}>
              <div className={styles.planName}>Nextia Assistant</div>
              <p className={styles.planDesc}>
                Todo lo que necesitás para automatizar la atención de tu negocio.
              </p>

              <div className={styles.featureGroup}>
                <span className={styles.featureGroupLabel}>Implementación incluye:</span>
                <ul className={styles.featureList}>
                  {ASSISTANT_ITEMS.map((item) => (
                    <li key={item} className={styles.featureItem}>
                      <Check size={14} strokeWidth={2.5} className={styles.check} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.featureGroup}>
                <span className={styles.featureGroupLabel}>Mantenimiento mensual incluye:</span>
                <ul className={styles.featureList}>
                  {MAINTENANCE_ITEMS.map((item) => (
                    <li key={item} className={styles.featureItem}>
                      <Check size={14} strokeWidth={2.5} className={styles.check} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.ctaPrimary}>
                <MessageCircle size={16} strokeWidth={2} />
                Quiero una demo
              </a>
            </div>
          </motion.div>

          {/* ── Enterprise ── */}
          <motion.div
            className={`${styles.card} ${styles.cardEnterprise}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <div className={styles.cardInner}>
              <div className={styles.planName}>Enterprise</div>
              <p className={styles.planDesc}>
                Para negocios que necesitan soluciones a medida, múltiples asistentes o integraciones complejas.
              </p>

              <div className={styles.featureGroup}>
                <span className={styles.featureGroupLabel}>Escalá sin límites:</span>
                <ul className={styles.featureList}>
                  {ENTERPRISE_ITEMS.map((item) => (
                    <li key={item} className={styles.featureItem}>
                      <Check size={14} strokeWidth={2.5} className={`${styles.check} ${styles.checkEnterprise}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.ctaSecondary}>
                <MessageCircle size={16} strokeWidth={2} />
                Consultar opciones
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
