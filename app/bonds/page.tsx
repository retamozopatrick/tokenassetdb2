import { Bonds } from '@/components/Bonds';
import { Footer } from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bonds — TokenAsset',
  description:
    'Dollar-denominated fixed income from $100. Earn periodic income with lower volatility than stocks or crypto.',
};

export default function BondsPage() {
  return (
    <>
      <main className="route-page">
        <Bonds />
      </main>
      <Footer />
    </>
  );
}
