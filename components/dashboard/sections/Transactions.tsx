'use client';

import { useState } from 'react';
import { I } from '../icons';
import { transactions, formatCurrency, formatDate, type TxType } from '../data';

const typeConfig: Record<TxType, { label: string; ico: keyof typeof I }> = {
  buy: { label: 'Token purchase', ico: 'arrowDownRight' },
  distribution: { label: 'Monthly distribution', ico: 'spark' },
  withdraw: { label: 'Withdrawal', ico: 'arrowUpRight' },
  deposit: { label: 'Deposit', ico: 'wallet' },
};

const filters: ({ key: 'all' } | { key: TxType })[] = [
  { key: 'all' }, { key: 'buy' }, { key: 'distribution' }, { key: 'withdraw' }, { key: 'deposit' },
];
const filterLabels: Record<string, string> = {
  all: 'All', buy: 'Purchases', distribution: 'Distributions', withdraw: 'Withdrawals', deposit: 'Deposits',
};

export function Transactions() {
  const [filter, setFilter] = useState<'all' | TxType>('all');
  const list = filter === 'all' ? transactions : transactions.filter((t) => t.type === filter);

  return (
    <>
      <div className="ta-page-head">
        <div>
          <div className="ta-eyebrow">Activity</div>
          <h1 className="h-title">Transactions <span className="accent">history.</span></h1>
          <div className="h-sub">Every purchase, distribution, deposit and withdrawal — recorded on-chain.</div>
        </div>
        <button className="btn btn-secondary btn-sm">
          Export CSV <I.download width={14} height={14} />
        </button>
      </div>

      <div className="ta-range" style={{ marginBottom: 18, flexWrap: 'wrap' }}>
        {filters.map((f) => (
          <button
            key={f.key}
            className={filter === f.key ? 'is-active' : ''}
            onClick={() => setFilter(f.key)}
          >
            {filterLabels[f.key]}
          </button>
        ))}
      </div>

      <div className="ta-card" style={{ padding: 8 }}>
        <table className="ta-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Asset</th>
              <th>Date</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {list.map((t) => {
              const cfg = typeConfig[t.type];
              const Ico = I[cfg.ico];
              return (
                <tr key={t.id}>
                  <td className="is-tx-type-cell" data-label="Type">
                    <div className={`ta-tx-type is-${t.type}`}>
                      <div className="ico"><Ico width={16} height={16} /></div>
                      <div>
                        <div className="lbl">{cfg.label}</div>
                        {t.hash && <div className="lbl-sub">{t.hash}</div>}
                      </div>
                    </div>
                  </td>
                  <td data-label="Asset">{t.asset}</td>
                  <td data-label="Date">{formatDate(t.date)}</td>
                  <td data-label="Status">
                    <span className="ta-status is-active"><span className="dot" /> {t.status}</span>
                  </td>
                  <td data-label="Amount">
                    <div className={`ta-tx-amt ${t.amount > 0 ? 'is-pos' : 'is-neg'}`}>
                      {formatCurrency(t.amount, { sign: true })}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
