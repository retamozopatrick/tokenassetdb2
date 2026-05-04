import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './dashboard.css';

export const metadata: Metadata = {
  title: 'Dashboard — TokenAsset',
  description:
    'Your portfolio, monthly income and tokenized investments at a glance.',
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return children;
}
