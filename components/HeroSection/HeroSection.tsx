import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import styles from './HeroSection.module.css';

export default function HeroSection(): React.ReactElement {
  return (
    <section className={styles.hero} aria-label="Hero">
      {/* ── Left column ─────────────────────────────────── */}
      <div className={styles.left}>

        {/* Badge */}
        <span className={styles.badge} aria-hidden="false">
          <span className={styles.badgeDot} />
          Sistema de Atención Comercial Inteligente
        </span>

        {/* H1 */}
        <h1 className={styles.headline}>
          <span className={styles.headlineLine1}>Respondé cada consulta</span>
          <span className={styles.headlineLine2}>en{' '}
            <span className={styles.gradientText}>segundos.</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className={styles.subtitle}>
          Eliminá los cuellos de botella operativos. Nextia atiende,
          gestiona y agenda de forma autónoma — para negocios con
          alto volumen de consultas.
        </p>

        {/* CTAs */}
        <div className={styles.ctas}>
          <Link href="#contacto" className={styles.ctaPrimary}>
            Agendar demo
            <ArrowRight size={16} strokeWidth={2.5} className={styles.ctaArrow} />
          </Link>
          <Link href="/casos-de-uso" className={styles.ctaSecondary}>
            Ver casos de uso
            <ChevronDown size={15} strokeWidth={2.5} className={styles.ctaChevron} />
          </Link>
        </div>
      </div>

      {/* ── Right column ────────────────────────────────── */}
      <div className={styles.right}>
        <div className={styles.robotWrapper}>
          <Image
            src="/images/robotito.png"
            alt="Mascota Nextia — robot amigable"
            width={480}
            height={480}
            priority
            className={styles.robot}
          />
        </div>
      </div>
    </section>
  );
}
