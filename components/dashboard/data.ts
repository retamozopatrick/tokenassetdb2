// Sample data driving the dashboard. All values illustrative.
// Centralized so sections can render consistently and figures cross-reference.

export type AssetStatus = 'funding' | 'active' | 'rented';

export type Investment = {
  id: string;
  name: string;
  loc: string;
  img: string;
  status: AssetStatus;
  currentValue: number;
  monthlyIncome: number;
  ownership: number; // pct
  tokensOwned: number;
  nextPayout: string; // ISO date
  apy: number;       // pct
  purchasePrice: number;
  netIncome: number;
  expenses: number;
  type: 'real-estate' | 'fixed-income' | 'other';
};

export const investments: Investment[] = [
  {
    id: 'salaverry-2807',
    name: 'Salaverry 2807',
    loc: 'San Isidro, Lima',
    img: 'https://images.unsplash.com/photo-1582268611958-ebfd161df9d8?w=1200&q=85&auto=format&fit=crop',
    status: 'rented',
    currentValue: 4820,
    monthlyIncome: 36.4,
    ownership: 0.82,
    tokensOwned: 482,
    nextPayout: '2026-05-15',
    apy: 9.05,
    purchasePrice: 4500,
    netIncome: 412,
    expenses: 88,
    type: 'real-estate',
  },
  {
    id: 'el-recuerdo',
    name: 'El Recuerdo Apt.',
    loc: 'Miraflores, Lima',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=85&auto=format&fit=crop',
    status: 'rented',
    currentValue: 3210,
    monthlyIncome: 22.7,
    ownership: 0.54,
    tokensOwned: 321,
    nextPayout: '2026-05-15',
    apy: 8.5,
    purchasePrice: 3000,
    netIncome: 261,
    expenses: 54,
    type: 'real-estate',
  },
  {
    id: 'panorama-loft',
    name: 'Panorama Loft',
    loc: 'Barranco, Lima',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=85&auto=format&fit=crop',
    status: 'active',
    currentValue: 2150,
    monthlyIncome: 16.1,
    ownership: 0.36,
    tokensOwned: 215,
    nextPayout: '2026-05-15',
    apy: 9.0,
    purchasePrice: 2050,
    netIncome: 184,
    expenses: 42,
    type: 'real-estate',
  },
  {
    id: 'pacific-bond-26',
    name: 'Pacific Series Note 2026',
    loc: 'Fixed-income tranche',
    img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&q=85&auto=format&fit=crop',
    status: 'active',
    currentValue: 1500,
    monthlyIncome: 9.4,
    ownership: 0.12,
    tokensOwned: 150,
    nextPayout: '2026-05-30',
    apy: 7.5,
    purchasePrice: 1500,
    netIncome: 113,
    expenses: 0,
    type: 'fixed-income',
  },
];

// Portfolio chart sample series for different ranges
export const portfolioSeries: Record<'1M' | '6M' | '1Y' | 'ALL', { date: string; value: number }[]> = {
  '1M': [
    { date: 'Apr 04', value: 11420 },
    { date: 'Apr 09', value: 11470 },
    { date: 'Apr 14', value: 11510 },
    { date: 'Apr 19', value: 11580 },
    { date: 'Apr 24', value: 11620 },
    { date: 'Apr 29', value: 11680 },
    { date: 'May 04', value: 11680 },
  ],
  '6M': [
    { date: 'Nov',  value: 9800 },
    { date: 'Dec',  value: 10100 },
    { date: 'Jan',  value: 10380 },
    { date: 'Feb',  value: 10720 },
    { date: 'Mar',  value: 11240 },
    { date: 'Apr',  value: 11620 },
    { date: 'May',  value: 11680 },
  ],
  '1Y': [
    { date: 'May 25', value: 8400 },
    { date: 'Jul 25', value: 8950 },
    { date: 'Sep 25', value: 9420 },
    { date: 'Nov 25', value: 9800 },
    { date: 'Jan 26', value: 10380 },
    { date: 'Mar 26', value: 11240 },
    { date: 'May 26', value: 11680 },
  ],
  'ALL': [
    { date: '2023', value: 4200 },
    { date: '2024 H1', value: 5800 },
    { date: '2024 H2', value: 7400 },
    { date: '2025 H1', value: 9100 },
    { date: '2025 H2', value: 10300 },
    { date: '2026 H1', value: 11680 },
  ],
};

// TKNA NAV trend
export const navSeries: { date: string; value: number }[] = [
  { date: 'Nov', value: 1.024 },
  { date: 'Dec', value: 1.038 },
  { date: 'Jan', value: 1.052 },
  { date: 'Feb', value: 1.067 },
  { date: 'Mar', value: 1.083 },
  { date: 'Apr', value: 1.099 },
  { date: 'May', value: 1.114 },
];

// Monthly income statement (last 6 months)
export const incomeStatements: { month: string; total: number; sources: { realEstate: number; fixedIncome: number; other: number } }[] = [
  { month: 'May 2026', total: 84.6, sources: { realEstate: 75.2, fixedIncome: 9.4, other: 0 } },
  { month: 'Apr 2026', total: 82.1, sources: { realEstate: 73.4, fixedIncome: 8.7, other: 0 } },
  { month: 'Mar 2026', total: 79.5, sources: { realEstate: 71.0, fixedIncome: 8.5, other: 0 } },
  { month: 'Feb 2026', total: 77.0, sources: { realEstate: 69.3, fixedIncome: 7.7, other: 0 } },
  { month: 'Jan 2026', total: 73.4, sources: { realEstate: 65.9, fixedIncome: 7.5, other: 0 } },
  { month: 'Dec 2025', total: 71.2, sources: { realEstate: 63.9, fixedIncome: 7.3, other: 0 } },
];

// Investment opportunities
export type Opportunity = {
  id: string;
  name: string;
  loc: string;
  img: string;
  apy: number;
  fundedPct: number;
  minInvestment: number;
  type: 'Real Estate' | 'Bonds' | 'Mixed';
};

export const opportunities: Opportunity[] = [
  {
    id: 'malecon-tower',
    name: 'Malecón Tower 1402',
    loc: 'Miraflores, Lima',
    img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85&auto=format&fit=crop',
    apy: 10.5,
    fundedPct: 68,
    minInvestment: 100,
    type: 'Real Estate',
  },
  {
    id: 'pacific-residences',
    name: 'Pacific Residences',
    loc: 'San Isidro, Lima',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85&auto=format&fit=crop',
    apy: 9.2,
    fundedPct: 42,
    minInvestment: 100,
    type: 'Real Estate',
  },
  {
    id: 'series-note-27',
    name: 'Series Note 2027',
    loc: 'Fixed-income tranche',
    img: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=1400&q=85&auto=format&fit=crop',
    apy: 8.0,
    fundedPct: 91,
    minInvestment: 250,
    type: 'Bonds',
  },
];

// P2P aggregated interest
export const p2pBuying: { tokens: number; price: number }[] = [
  { tokens: 220, price: 1.110 },
  { tokens: 480, price: 1.108 },
  { tokens: 1100, price: 1.102 },
];

export const p2pSelling: { tokens: number; price: number }[] = [
  { tokens: 180, price: 1.122 },
  { tokens: 540, price: 1.128 },
  { tokens: 920, price: 1.135 },
];

// Transactions
export type TxType = 'buy' | 'distribution' | 'withdraw' | 'deposit';
export type Transaction = {
  id: string;
  date: string; // ISO
  type: TxType;
  asset: string;
  amount: number;   // signed in USD
  status: 'confirmed' | 'pending';
  hash?: string;
};

export const transactions: Transaction[] = [
  { id: 't1', date: '2026-05-02', type: 'distribution', asset: 'Salaverry 2807', amount: 36.4,  status: 'confirmed', hash: '0x9f2c…a14b' },
  { id: 't2', date: '2026-05-02', type: 'distribution', asset: 'El Recuerdo Apt.', amount: 22.7, status: 'confirmed', hash: '0x4dd1…77c2' },
  { id: 't3', date: '2026-04-28', type: 'buy',          asset: 'TKNA',              amount: -500,  status: 'confirmed', hash: '0x88aa…3318' },
  { id: 't4', date: '2026-04-15', type: 'distribution', asset: 'Panorama Loft',     amount: 16.1,  status: 'confirmed', hash: '0xab12…ee94' },
  { id: 't5', date: '2026-04-10', type: 'deposit',      asset: 'USDC',              amount: 1000,  status: 'confirmed', hash: '0x12ef…0001' },
  { id: 't6', date: '2026-04-02', type: 'distribution', asset: 'Salaverry 2807',    amount: 35.8,  status: 'confirmed', hash: '0x55cc…b201' },
  { id: 't7', date: '2026-03-25', type: 'withdraw',     asset: 'USDC → bank',       amount: -250,  status: 'confirmed', hash: '0x7711…d4f0' },
  { id: 't8', date: '2026-03-12', type: 'buy',          asset: 'Salaverry 2807',    amount: -800,  status: 'confirmed', hash: '0x9999…aa00' },
];

// Asset price (per property) and rental income series — used in detail view
export const detailRentalSeries: { date: string; value: number }[] = [
  { date: 'Nov', value: 32.0 },
  { date: 'Dec', value: 33.4 },
  { date: 'Jan', value: 34.1 },
  { date: 'Feb', value: 34.8 },
  { date: 'Mar', value: 35.6 },
  { date: 'Apr', value: 35.8 },
  { date: 'May', value: 36.4 },
];

export const detailValueSeries: { date: string; value: number }[] = [
  { date: 'Nov', value: 4500 },
  { date: 'Dec', value: 4540 },
  { date: 'Jan', value: 4600 },
  { date: 'Feb', value: 4680 },
  { date: 'Mar', value: 4740 },
  { date: 'Apr', value: 4800 },
  { date: 'May', value: 4820 },
];

// Pro dashboard income / cost time series
export const proIncomeSeries: { date: string; value: number }[] = [
  { date: 'Nov', value: 71200 }, { date: 'Dec', value: 73400 },
  { date: 'Jan', value: 75100 }, { date: 'Feb', value: 76800 },
  { date: 'Mar', value: 78900 }, { date: 'Apr', value: 81200 },
  { date: 'May', value: 84600 },
];

export const proCostSeries: { date: string; value: number }[] = [
  { date: 'Nov', value: 18400 }, { date: 'Dec', value: 18800 },
  { date: 'Jan', value: 19100 }, { date: 'Feb', value: 19400 },
  { date: 'Mar', value: 19800 }, { date: 'Apr', value: 20100 },
  { date: 'May', value: 20600 },
];

// Helpers
export function totalPortfolioValue(): number {
  return investments.reduce((s, i) => s + i.currentValue, 0);
}
export function totalInvested(): number {
  return investments.reduce((s, i) => s + i.purchasePrice, 0);
}
export function totalMonthlyIncome(): number {
  return investments.reduce((s, i) => s + i.monthlyIncome, 0);
}
export function blendedYield(): number {
  const total = totalPortfolioValue();
  return investments.reduce((s, i) => s + (i.apy * (i.currentValue / total)), 0);
}

export function formatCurrency(n: number, opts: { decimals?: number; sign?: boolean } = {}): string {
  const decimals = opts.decimals ?? (Math.abs(n) < 1000 ? 2 : 0);
  const v = Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const prefix = opts.sign && n > 0 ? '+' : n < 0 ? '−' : '';
  return `${prefix}$${v}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function shortDate(iso: string): string {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
