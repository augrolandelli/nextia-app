import Link from 'next/link';
import HeroSection from '@/components/HeroSection/HeroSection';
import StatsSection from '@/components/StatsSection/StatsSection';
import SolucionesSection from '@/components/SolucionesSection/SolucionesSection';
import ChatDemoSection from '@/components/ChatDemoSection/ChatDemoSection';
import IntegracionesSection from '@/components/IntegracionesSection/IntegracionesSection';
import PreciosSection from '@/components/PreciosSection/PreciosSection';
import FAQSection from '@/components/FAQSection/FAQSection';
import ContactoSection from '@/components/ContactoSection/ContactoSection';
import styles from './page.module.css';

export default function Home(): React.ReactElement {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <SolucionesSection />
      <ChatDemoSection />
      <IntegracionesSection />
      <div className={styles.casosWrapper}>
        <Link href="/proceso" className={styles.casosBtn}>
          Ver cómo funciona →
        </Link>
      </div>
      <PreciosSection />
      <FAQSection />
      <ContactoSection />
    </>
  );
}
