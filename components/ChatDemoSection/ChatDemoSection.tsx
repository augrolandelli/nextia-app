'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCheck, Wifi } from 'lucide-react';
import styles from './ChatDemoSection.module.css';

interface Message {
  from: 'user' | 'bot';
  text: string;
  time: string;
  delay: number;
}

const MESSAGES: Message[] = [
  {
    from: 'user',
    text: 'Hola, ¿cuánto cuesta el tratamiento?',
    time: '14:02',
    delay: 0,
  },
  {
    from: 'bot',
    text: 'Hola, gracias por escribirnos. El tratamiento tiene un valor de $X. ¿Le gustaría que le muestre los horarios disponibles para esta semana?',
    time: '14:02',
    delay: 1000,
  },
  {
    from: 'user',
    text: 'Sí',
    time: '14:03',
    delay: 2000,
  },
  {
    from: 'bot',
    text: 'Muy bien. Tengo disponibilidad el martes a las 15:00 o el jueves a las 18:00. ¿Cuál prefiere?',
    time: '14:03',
    delay: 3000,
  },
];

export default function ChatDemoSection(): React.ReactElement {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    MESSAGES.forEach((msg, idx) => {
      const t = setTimeout(() => {
        setShown(idx + 1);
      }, msg.delay + 300);
      timers.push(t);
      i = idx;
    });
    return () => timers.forEach(clearTimeout);
  }, [visible]);

  return (
    <section
      id="demo"
      ref={ref}
      className={`${styles.section} ${visible ? styles.visible : ''}`}
    >
      <div className={styles.inner}>
        {/* Left — copy */}
        <div className={styles.left}>
          <span className={styles.eyebrow}>Interacción natural</span>
          <h2 className={styles.title}>
            Responde como un{' '}
            <span className={styles.accent}>humano.</span>
            <br />
            Trabaja como una{' '}
            <span className={styles.accent}>máquina.</span>
          </h2>
          <p className={styles.body}>
            El asistente entiende el lenguaje natural, guía la conversación
            y convierte cada consulta en un cliente — en segundos,
            a cualquier hora.
          </p>
          <ul className={styles.bullets}>
            <li><span className={styles.bullet} />Sin formularios ni apps extra</li>
            <li><span className={styles.bullet} />Tono adaptado a tu negocio</li>
            <li><span className={styles.bullet} />Nunca inventa información</li>
          </ul>
        </div>

        {/* Right — phone mockup */}
        <div className={styles.right}>
          <div className={styles.phone}>
            {/* Status bar */}
            <div className={styles.statusBar}>
              <span className={styles.statusTime}>14:02</span>
              <Wifi size={12} strokeWidth={2} className={styles.statusIcon} />
            </div>

            {/* Chat header */}
            <div className={styles.chatHeader}>
              <div className={styles.avatar}>N</div>
              <div className={styles.chatInfo}>
                <span className={styles.chatName}>Nextia Assistant</span>
                <span className={styles.chatStatus}>en línea</span>
              </div>
            </div>

            {/* Messages */}
            <div className={styles.messages}>
              {MESSAGES.map((msg, i) => (
                <div
                  key={i}
                  className={`${styles.bubble} ${styles[`bubble_${msg.from}`]} ${i < shown ? styles.bubbleVisible : ''}`}
                >
                  <p className={styles.bubbleText}>{msg.text}</p>
                  <span className={styles.bubbleMeta}>
                    {msg.time}
                    {msg.from === 'bot' && (
                      <CheckCheck size={12} strokeWidth={2.5} className={styles.checkIcon} />
                    )}
                  </span>
                </div>
              ))}

              {/* Typing indicator */}
              {visible && shown < MESSAGES.length && (
                <div className={`${styles.bubble} ${styles.bubble_bot} ${styles.bubbleVisible} ${styles.typing}`}>
                  <span /><span /><span />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
