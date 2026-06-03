'use client';

import { useRef, useState } from 'react';
import {
  useScroll,
  useTransform,
  useMotionValueEvent,
  motion,
  AnimatePresence,
} from 'framer-motion';
import { Search, Settings2, FlaskConical, Rocket, Check } from 'lucide-react';
import styles from './RoadmapSection.module.css';

interface RoadmapStep {
  week: string;
  icon: React.ElementType;
  title: string;
  description: string;
  detail: string;
}

const STEPS: RoadmapStep[] = [
  {
    week: 'Semana 1',
    icon: Search,
    title: 'Relevamiento',
    description:
      'Diagnóstico operativo, recolección de información sobre el negocio, servicios, precios y flujos de atención.',
    detail:
      'Nos sentamos con vos (o con tu equipo) para entender cada aspecto del negocio: qué preguntas recibís, cómo respondés, qué herramientas usás y dónde están los cuellos de botella.',
  },
  {
    week: 'Semana 2',
    icon: Settings2,
    title: 'Configuración',
    description:
      'Entrenamiento de la IA, configuración de flujos e integraciones con agenda, canales y CRM.',
    detail:
      'Entrenamos el asistente con tu información real, configuramos los flujos de conversación, conectamos los canales (WhatsApp, Instagram) y lo integramos con tu sistema de agenda o CRM.',
  },
  {
    week: 'Semana 3',
    icon: FlaskConical,
    title: 'Testing',
    description:
      'Testing intensivo, ajustes de respuestas, validación de integraciones y prueba con el cliente.',
    detail:
      'Corremos pruebas exhaustivas simulando escenarios reales. Ajustamos respuestas, afinamos el tono y validamos que todas las integraciones funcionen. Vos participás en la validación final.',
  },
  {
    week: 'Semana 4',
    icon: Rocket,
    title: 'Lanzamiento',
    description:
      'Puesta en marcha en producción, monitoreo inicial y entrega completa del sistema funcionando.',
    detail:
      'Activamos el sistema en producción. Monitoreamos los primeros días de operación en tiempo real, hacemos ajustes finos y te entregamos el sistema 100% funcional con soporte post-lanzamiento.',
  },
];

export default function RoadmapSection(): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  /* Progress line fill: 0→100% as scroll goes 0→1 */
  const lineFill = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const step = Math.min(STEPS.length - 1, Math.floor(v * STEPS.length));
    setActiveStep(step);
  });

  const ActiveIcon = STEPS[activeStep].icon;

  return (
    <section id="roadmap" className={styles.section}>

      {/* ── Scroll container: 300vh gives ~75vh per step ── */}
      <div ref={containerRef} className={styles.scrollContainer}>
        <div className={styles.sticky}>

          {/* Header */}
          <div className={styles.header}>
            <span className={styles.eyebrow}>Camino al lanzamiento</span>
            <h2 className={styles.title}>
              Proceso <span className={styles.accent}>llave en mano</span>
            </h2>
          </div>

          {/* Layout: timeline left + detail right */}
          <div className={styles.layout}>

            {/* ── Left: vertical timeline ── */}
            <div className={styles.timeline}>
              {/* background track line */}
              <div className={styles.lineTrack} aria-hidden="true">
                <motion.div
                  className={styles.lineFill}
                  style={{ height: lineFill }}
                />
              </div>

              {STEPS.map((step, i) => {
                const Icon = step.icon;
                const isPast   = i < activeStep;
                const isActive = i === activeStep;

                return (
                  <div
                    key={step.week}
                    className={`${styles.node} ${
                      isActive ? styles.nodeActive :
                      isPast   ? styles.nodePast   :
                                 styles.nodeFuture
                    }`}
                  >
                    <div className={styles.nodeIconWrap}>
                      {isPast
                        ? <Check size={16} strokeWidth={2.5} />
                        : <Icon  size={16} strokeWidth={1.75} />
                      }
                      {isActive && (
                        <div className={styles.nodePulse} aria-hidden="true" />
                      )}
                    </div>
                    <div className={styles.nodeText}>
                      <span className={styles.nodeWeek}>{step.week}</span>
                      <span className={styles.nodeTitle}>{step.title}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ── Right: detail card ── */}
            <div className={styles.detailWrapper}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 32, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
                  exit={{    opacity: 0, y: -24, filter: 'blur(4px)' }}
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  className={styles.detailCard}
                >
                  {/* Step number */}
                  <span className={styles.stepNum}>
                    0{activeStep + 1}
                  </span>

                  {/* Icon */}
                  <div className={styles.detailIconWrap}>
                    <ActiveIcon size={28} strokeWidth={1.5} />
                    <div className={styles.detailIconGlow} aria-hidden="true" />
                  </div>

                  {/* Week tag */}
                  <span className={styles.detailWeek}>
                    {STEPS[activeStep].week}
                  </span>

                  {/* Title */}
                  <h3 className={styles.detailTitle}>
                    {STEPS[activeStep].title}
                  </h3>

                  {/* Detail text */}
                  <p className={styles.detailText}>
                    {STEPS[activeStep].detail}
                  </p>

                  {/* Progress dots */}
                  <div className={styles.dots} aria-hidden="true">
                    {STEPS.map((_, i) => (
                      <div
                        key={i}
                        className={`${styles.dot} ${i <= activeStep ? styles.dotActive : ''}`}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Scroll hint (only on first step) */}
          <AnimatePresence>
            {activeStep === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={styles.scrollHint}
                aria-hidden="true"
              >
                <span>Scrolleá para ver el proceso</span>
                <motion.div
                  className={styles.scrollArrow}
                  animate={{ y: [0, 6, 0] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                >
                  ↓
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
