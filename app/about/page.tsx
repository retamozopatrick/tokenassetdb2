import { About } from '@/components/About';
import { Footer } from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — TokenAsset',
  description:
    'Learn about tokenization, how TokenAsset works, and why fractional real estate is the future of investing.',
};

export default function AboutPage() {
  return (
    <>
      <main className="route-page">
        <About />
      </main>
      <Footer />
    </>
  );
}
