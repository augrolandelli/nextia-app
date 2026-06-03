'use client';

import { useEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import styles from './FAQSection.module.css';

interface FAQ {
  q: string;
  a: string;
}

const FAQS: FAQ[] = [
  {
    q: '¿Cómo funciona el asistente de Nextia?',
    a: 'Creamos un asistente virtual entrenado con la información específica de tu negocio: servicios, precios, horarios, preguntas frecuentes y flujos de agenda. Opera en tus canales de mensajería (WhatsApp, Instagram, Facebook) respondiendo de forma natural y guiando a cada cliente hacia la reserva o la conversión.',
  },
  {
    q: '¿En qué plataformas funciona?',
    a: 'El asistente opera en WhatsApp Business API, Instagram Direct y Facebook Messenger. Los tres canales se gestionan desde una misma plataforma centralizada, con métricas y conversaciones unificadas.',
  },
  {
    q: '¿Cuánto tiempo tarda la implementación?',
    a: 'El proceso completo —desde la consultoría inicial hasta el lanzamiento— toma 4 semanas. Semana 1: relevamiento y recolección de información. Semana 2: configuración de IA e integraciones. Semana 3: testing intensivo y ajustes. Semana 4: lanzamiento y puesta en marcha.',
  },
  {
    q: '¿Qué necesito de mi parte para implementar el asistente?',
    a: 'Básicamente, información sobre tu negocio: listado de servicios con precios y duración, horarios de atención, acceso a tu sistema de agenda o calendario, y un mínimo de 20 preguntas frecuentes de tus clientes. Nosotros nos encargamos del resto.',
  },
  {
    q: '¿Puede integrarse con mi agenda actual?',
    a: 'Sí. Trabajamos con Calendly, Google Calendar y agendas propias vía API. Si usás un sistema particular, lo evaluamos durante la etapa de diagnóstico para determinar la mejor forma de integración.',
  },
  {
    q: '¿Qué pasa si el asistente no sabe responder algo?',
    a: 'El asistente nunca inventa información. Si detecta que no tiene datos suficientes para responder con precisión, deriva automáticamente la conversación a un miembro de tu equipo. También podés configurar horarios de derivación para que el humano tome el control en ciertos momentos del día.',
  },
  {
    q: '¿Puedo pausar o cancelar el servicio?',
    a: 'El mantenimiento mensual no tiene permanencia mínima. Podés pausarlo o cancelarlo con 30 días de aviso. La implementación es un pago único, independiente del mantenimiento.',
  },
];

export default function FAQSection(): React.ReactElement {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const toggle = (i: number): void => {
    setOpen((prev) => (prev === i ? null : i));
  };

  return (
    <section id="faq" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>FAQ</span>
        <h2 className={styles.title}>
          Preguntas <span className={styles.accent}>frecuentes</span>
        </h2>
        <p className={styles.subtitle}>
          Todo lo que necesitás saber antes de automatizar tu negocio.
        </p>
      </div>

      <div className={styles.list}>
        {FAQS.map((faq, i) => (
          <div
            key={i}
            className={`${styles.item} ${open === i ? styles.itemOpen : ''}`}
            style={{ '--delay': `${i * 60}ms` } as React.CSSProperties}
          >
            <button
              className={styles.trigger}
              onClick={() => toggle(i)}
              aria-expanded={open === i}
            >
              <span className={styles.question}>{faq.q}</span>
              <span className={`${styles.icon} ${open === i ? styles.iconOpen : ''}`}>
                <Plus size={18} strokeWidth={2} />
              </span>
            </button>
            <div className={styles.answer} aria-hidden={open !== i}>
              <div className={styles.answerInner}>
                <p>{faq.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
