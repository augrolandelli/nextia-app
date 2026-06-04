'use client';

import { useEffect, useRef, useState } from 'react';
import { Sparkles, Smile, Heart, Brain, Leaf, MessageCircle } from 'lucide-react';
import styles from './CasosDeUsoSection.module.css';

interface Caso {
  icon: React.ElementType;
  nicho: string;
  problema: string;
  solucion: string;
  resultado: string;
}

const CASOS: Caso[] = [
  {
    icon: Sparkles,
    nicho: 'Centro de Estética',
    problema:
      'Los fines de semana y fuera de horario se acumulan consultas sin responder. Las clientas reservan en otro centro antes de que se les conteste.',
    solucion:
      'Nextia responde al instante, envía el menú de servicios y precios, y agenda el turno directo en el calendario — sin intervención humana.',
    resultado: 'Turnos capturados las 24hs, incluso a las 11pm del domingo.',
  },
  {
    icon: Smile,
    nicho: 'Clínica Odontológica',
    problema:
      'El equipo pasa horas respondiendo las mismas preguntas: ¿atienden obras sociales? ¿cuánto sale una limpieza? ¿tienen turno el sábado?',
    solucion:
      'El asistente resuelve el 80% de las consultas frecuentes y solo eleva al humano los casos que realmente lo requieren.',
    resultado: 'Personal enfocado en la atención clínica, no en el chat.',
  },
  {
    icon: Heart,
    nicho: 'Centro Médico Privado',
    problema:
      'Los pacientes consultan por múltiples especialidades. Coordinar agendas manualmente genera errores, superposiciones y cancelaciones.',
    solucion:
      'Nextia identifica la especialidad, verifica disponibilidad y confirma el turno con un recordatorio automático 24hs antes.',
    resultado: 'Menos ausencias, cero superposiciones, más pacientes atendidos.',
  },
  {
    icon: Brain,
    nicho: 'Psicólogo / Terapeuta',
    problema:
      'Responder consultas de nuevos pacientes interrumpe la jornada clínica y genera una carga emocional adicional fuera del horario.',
    solucion:
      'El asistente gestiona la primera consulta, califica el tipo de demanda y agenda sesiones de evaluación con total discreción.',
    resultado: 'Límite real entre vida personal y agenda profesional.',
  },
  {
    icon: Leaf,
    nicho: 'Nutricionista',
    problema:
      'Alta rotación de pacientes, muchas reprogramaciones y pacientes que no saben qué traer a la primera consulta.',
    solucion:
      'Nextia confirma turnos, envía instrucciones previas automáticamente y gestiona cambios sin llamadas de ida y vuelta.',
    resultado: 'Consultas mejor preparadas y menor tasa de ausentismo.',
  },
];

const WHATSAPP_MSG = encodeURIComponent(
  'Hola Nextia, me interesa automatizar la atención de mi negocio. Quiero agendar una demo.'
);
const WHATSAPP_URL = `https://wa.me/5491100000000?text=${WHATSAPP_MSG}`;

export default function CasosDeUsoSection(): React.ReactElement {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const caso = CASOS[active];
  const Icon = caso.icon;

  return (
    <section id="casos-de-uso" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>Casos de uso</span>
        <h2 className={styles.title}>
          Diseñado para negocios{' '}
          <span className={styles.accent}>con agenda</span>
        </h2>
        <p className={styles.subtitle}>
          Seleccioná tu industria y mirá cómo Nextia elimina el cuello de botella.
        </p>
      </div>

      <div className={styles.layout}>
        {/* Tab list */}
        <nav className={styles.tabs} aria-label="Industrias">
          {CASOS.map((c, i) => {
            const TabIcon = c.icon;
            return (
              <button
                key={c.nicho}
                className={`${styles.tab} ${active === i ? styles.tabActive : ''}`}
                onClick={() => setActive(i)}
                style={{ '--delay': `${i * 60}ms` } as React.CSSProperties}
              >
                <TabIcon size={16} strokeWidth={1.75} />
                <span>{c.nicho}</span>
              </button>
            );
          })}
        </nav>

        {/* Detail card */}
        <div className={styles.detail} key={active}>
          <div className={styles.detailHeader}>
            <span className={styles.detailIcon}>
              <Icon size={28} strokeWidth={1.5} />
            </span>
            <div>
              <h3 className={styles.detailTitle}>{caso.nicho}</h3>
            </div>
          </div>

          <div className={styles.blocks}>
            <div className={styles.block}>
              <span className={styles.blockLabel}>El problema</span>
              <p className={styles.blockText}>{caso.problema}</p>
            </div>
            <div className={`${styles.block} ${styles.blockSolucion}`}>
              <span className={styles.blockLabel}>La solución Nextia</span>
              <p className={styles.blockText}>{caso.solucion}</p>
            </div>
            <div className={`${styles.block} ${styles.blockResultado}`}>
              <span className={styles.blockLabel}>Resultado</span>
              <p className={styles.blockText}>{caso.resultado}</p>
            </div>
          </div>

          <div className={styles.detailGlow} aria-hidden="true" />
        </div>
        </div>

        <div className={styles.ctaWrapper}>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.ctaPrimary}>
            <MessageCircle size={16} strokeWidth={2} />
            Agendar una demo
          </a>
        </div>
      </section>
  );
}
