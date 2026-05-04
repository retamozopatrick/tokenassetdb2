import { Properties } from '@/components/Properties';
import { Footer } from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Properties — TokenAsset',
  description:
    'Browse tokenized real estate properties. Each listing is backed by a real, audited property under a regulated SPV.',
};

export default function PropertiesPage() {
  return (
    <>
      <main className="route-page">
        <Properties />
      </main>
      <Footer />
    </>
  );
}
