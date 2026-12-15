import { PartnersSection } from '../../../components/public/PartnersSection';
import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: 'Partners',
  description:
    'ORI6IN Education banking & education loan partners, international student accommodation, health insurance, and strategic partnerships.',
  path: '/partners',
});

export default function PartnersPage() {
  return (
    <main id="main-content" className="pub">
      <PartnersSection />
    </main>
  );
}
