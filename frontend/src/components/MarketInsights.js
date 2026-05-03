import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

export default function MarketInsights({ insights, rankings, listings }) {
  if (!insights) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Market Intelligence</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>What the entire review corpus reveals about this market.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Top complaints */}
        <div className="card">
          <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#f87171', marginBottom: 14 }}>
            🔴 Top Complaints
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {insights.top_complaint_themes?.map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--text-dim)', minWidth: 24 }}>{i + 1}</div>
                <div style={{ flex: 1, fontSize: 14, lineHeight: 1.4 }}>{t}</div>
                <div className="score-bar" style={{ width: 60 }}>
                  <div className="score-fill" style={{ width: `${100 - i * 25}%`, background: '#ef4444' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top praises */}
        <div className="card">
          <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#4ade80', marginBottom: 14 }}>
            🟢 Top Praises
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {insights.top_praise_themes?.map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--text-dim)', minWidth: 24 }}>{i + 1}</div>
                <div style={{ flex: 1, fontSize: 14, lineHeight: 1.4 }}>{t}</div>
                <div className="score-bar" style={{ width: 60 }}>
                  <div className="score-fill" style={{ width: `${100 - i * 25}%`, background: '#22c55e' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market summary + whitespace */}
      {insights.market_summary && (
        <div className="card" style={{ borderLeft: '3px solid var(--accent2)', borderRadius: '0 12px 12px 0' }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--accent2)', marginBottom: 10 }}>
            Market Summary
          </div>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: insights.whitespace_opportunity ? 16 : 0 }}>
            {insights.market_summary}
          </p>
          {insights.whitespace_opportunity && (
            <div style={{ padding: '12px 16px', background: 'rgba(124,58,237,0.06)', borderRadius: 8, border: '1px solid rgba(124,58,237,0.15)' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent2)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                💡 Whitespace Opportunity
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                {insights.whitespace_opportunity}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Competitor rankings */}
      {rankings && listings && (
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Overall Competitor Rankings</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {rankings.map((r, i) => {
              const listing = listings.find(l => l.asin === r.asin);
              return (
                <div key={r.asin} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 20px' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, color: i === 0 ? '#fbbf24' : i === 1 ? '#94a3b8' : i === 2 ? '#cd7c2b' : 'var(--text-dim)', minWidth: 36, textAlign: 'center' }}>
                    {i + 1}
                  </div>
                  {listing?.main_image && (
                    <img src={listing.main_image} alt="" style={{ width: 40, height: 40, objectFit: 'contain', background: 'white', borderRadius: 6, padding: 2, flexShrink: 0 }} />
                  )}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500, fontSize: 14 }}>{listing?.title?.slice(0, 60) || r.asin}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{r.why}</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: r.overall_score >= 8 ? '#4ade80' : r.overall_score >= 6 ? '#fbbf24' : '#f87171' }}>
                      {r.overall_score}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>/10</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
