import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function RevenueTable({ listings, target_asin }) {
  if (!listings) return null;

  const sorted = [...listings].sort(
    (a, b) => (b.estimated_revenue?.estimated_revenue || 0) - (a.estimated_revenue?.estimated_revenue || 0)
  );

  const maxRev = sorted[0]?.estimated_revenue?.estimated_revenue || 1;
  const totalMarket = sorted.reduce((s, l) => s + (l.estimated_revenue?.estimated_revenue || 0), 0);

  const chartData = sorted.map(l => ({
    name: l.brand || l.asin,
    revenue: l.estimated_revenue?.estimated_revenue || 0,
    asin: l.asin,
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700 }}>Revenue Estimates</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 4 }}>
            Based on Amazon BSR → sales methodology (Jungle Scout model)
          </p>
        </div>
        <div className="card" style={{ padding: '12px 20px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--green)' }}>
            ${(totalMarket / 1000).toFixed(0)}K
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Total market/mo</div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="card" style={{ padding: '24px 16px' }}>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} margin={{ top: 0, right: 16, bottom: 0, left: 0 }}>
            <XAxis dataKey="name" tick={{ fill: '#8885a0', fontSize: 12, fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#8885a0', fontSize: 11, fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
            <Tooltip
              contentStyle={{ background: '#111118', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, fontFamily: 'DM Sans', fontSize: 13 }}
              labelStyle={{ color: '#f0eff8', fontWeight: 500 }}
              formatter={(v) => [`$${v.toLocaleString()}`, 'Est. Monthly Revenue']}
            />
            <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.asin === target_asin ? '#ff6b35' : '#3b82f6'} fillOpacity={entry.asin === target_asin ? 1 : 0.6} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, background: '#ff6b35', borderRadius: 2, display: 'inline-block' }} />Your listing</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, background: '#3b82f6', borderRadius: 2, display: 'inline-block', opacity: 0.6 }} />Competitors</span>
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              {['#', 'Product', 'ASIN', 'Rating', 'Price', 'BSR', 'Est. Sales/mo', 'Est. Revenue/mo', 'Confidence'].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((listing, i) => {
              const isTarget = listing.asin === target_asin;
              const rev = listing.estimated_revenue || {};
              return (
                <tr key={listing.asin} style={{ borderBottom: '1px solid var(--border)', background: isTarget ? 'rgba(255,107,53,0.04)' : 'transparent' }}>
                  <td style={{ padding: '14px 16px', fontSize: 14, color: 'var(--text-muted)' }}>{i + 1}</td>
                  <td style={{ padding: '14px 16px', maxWidth: 200 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {listing.main_image && (
                        <img src={listing.main_image} alt="" style={{ width: 36, height: 36, objectFit: 'contain', background: 'white', borderRadius: 4, padding: 2, flexShrink: 0 }} />
                      )}
                      <div>
                        <div style={{ fontSize: 13, fontWeight: isTarget ? 600 : 400, color: isTarget ? 'var(--accent)' : 'var(--text)', lineHeight: 1.3 }}>
                          {listing.title?.slice(0, 50)}{listing.title?.length > 50 ? '…' : ''}
                        </div>
                        {isTarget && <div style={{ fontSize: 11, color: 'var(--accent)', marginTop: 2 }}>YOUR LISTING</div>}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: 12, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{listing.asin}</td>
                  <td style={{ padding: '14px 16px', fontSize: 14 }}>
                    <span style={{ color: '#fbbf24' }}>⭐</span> {listing.rating}
                    <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>{(listing.ratings_total || 0).toLocaleString()}</div>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: 14, fontWeight: 500 }}>${listing.price}</td>
                  <td style={{ padding: '14px 16px', fontSize: 13, color: 'var(--text-muted)' }}>#{(listing.bsr || 0).toLocaleString()}</td>
                  <td style={{ padding: '14px 16px', fontSize: 14, fontWeight: 500 }}>{(rev.estimated_sales || 0).toLocaleString()}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: isTarget ? 'var(--green)' : 'var(--text)' }}>
                      ${(rev.estimated_revenue || 0).toLocaleString()}
                    </div>
                    <div className="score-bar" style={{ marginTop: 4, width: 80 }}>
                      <div className="score-fill" style={{ width: `${((rev.estimated_revenue || 0) / maxRev) * 100}%`, background: isTarget ? 'var(--accent)' : 'var(--blue)' }} />
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span className={`badge badge-${rev.confidence === 'high' ? 'low' : rev.confidence === 'medium' ? 'medium' : 'high'}`}>
                      {rev.confidence || 'low'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.6 }}>
        * Revenue estimates use BSR-to-sales conversion based on Jungle Scout's publicly documented methodology. Actual results vary by season, ad spend, and category. Treat as directional, not precise.
      </div>
    </div>
  );
}
