import type { Metadata } from 'next';
import ProblemaSection from '@/components/ProblemaSection/ProblemaSection';
import CasosDeUsoSection from '@/components/CasosDeUsoSection/CasosDeUsoSection';

export const metadata: Metadata = {
  title: 'Casos de uso | Nextia',
  description:
    'Descubrí cómo Nextia resuelve los problemas de gestión de consultas en diferentes industrias: clínicas, centros de estética, psicólogos y más.',
};

export default function CasosDeUsoPage(): React.ReactElement {
  return (
    <>
      <ProblemaSection />
      <CasosDeUsoSection />
    </>
  );
}
