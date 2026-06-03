import type { Metadata } from 'next';
import FlujoSection from '@/components/FlujoSection/FlujoSection';
import RoadmapSection from '@/components/RoadmapSection/RoadmapSection';

export const metadata: Metadata = {
  title: 'Cómo operamos | Nextia',
  description:
    'Conocé el flujo de trabajo de Nextia y el proceso estructurado de 4 semanas desde el diagnóstico hasta el lanzamiento de tu asistente.',
};

export default function ProcesoPage(): React.ReactElement {
  return (
    <>
      <FlujoSection />
      <RoadmapSection />
    </>
  );
}
