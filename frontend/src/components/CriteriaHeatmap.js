import React, { useState } from 'react';

function scoreColor(score) {
  if (score >= 8) return { bg: 'rgba(34,197,94,0.15)', color: '#4ade80', border: 'rgba(34,197,94,0.2)' };
  if (score >= 6) return { bg: 'rgba(245,158,11,0.12)', color: '#fbbf24', border: 'rgba(245,158,11,0.2)' };
  return { bg: 'rgba(239,68,68,0.12)', color: '#f87171', border: 'rgba(239,68,68,0.2)' };
}

export default function CriteriaHeatmap({ criteria, listings, target_asin }) {
  const [selected, setSelected] = useState(null);
  if (!criteria || !listings) return null;

  const selectedCriterion = criteria.find(c => c.criterion === selected);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700 }}>Purchase Criteria Scorecard</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 4 }}>
          What customers actually care about, scored per listing by Claude. Click a criterion for details.
        </p>
      </div>

      {/* Heatmap grid */}
      <div className="card" style={{ overflowX: 'auto', padding: 0 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '14px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', minWidth: 180 }}>
                Criterion
              </th>
              <th style={{ padding: '14px 12px', textAlign: 'center', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Priority
              </th>
              {listings.map(l => (
                <th key={l.asin} style={{ padding: '14px 8px', textAlign: 'center', minWidth: 80, fontSize: 11, color: l.asin === target_asin ? 'var(--accent)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {l.asin === target_asin ? '⬛ YOU' : (l.brand || l.asin).slice(0, 10)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {criteria.map((c, i) => (
              <tr
                key={i}
                style={{ borderBottom: '1px solid var(--border)', cursor: 'pointer', background: selected === c.criterion ? 'rgba(255,107,53,0.05)' : 'transparent', transition: 'background 0.15s' }}
                onClick={() => setSelected(selected === c.criterion ? null : c.criterion)}
              >
                <td style={{ padding: '14px 20px' }}>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{c.criterion}</div>
                  {selected === c.criterion && (
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.5 }}>{c.description}</div>
                  )}
                </td>
                <td style={{ padding: '14px 12px', textAlign: 'center' }}>
                  <span className={`badge badge-${c.importance === 'high' ? 'high' : c.importance === 'medium' ? 'medium' : 'low'}`}>
                    {c.importance}
                  </span>
                </td>
                {listings.map(l => {
                  const scoreObj = c.scores?.[l.asin];
                  const score = scoreObj?.score || 0;
                  const { bg, color, border } = scoreColor(score);
                  return (
                    <td key={l.asin} style={{ padding: '10px 8px', textAlign: 'center' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40, borderRadius: 8, background: bg, border: `1px solid ${border}`, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color }}>
                        {score}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail panel */}
      {selectedCriterion && (
        <div className="card" style={{ borderColor: 'rgba(255,107,53,0.2)', background: 'rgba(255,107,53,0.03)' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 6 }}>
            {selectedCriterion.criterion}
          </div>
          <p style={{ color: 'var(--text-muted)', marginBottom: 20, lineHeight: 1.6 }}>{selectedCriterion.description}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
            {listings.map(l => {
              const scoreObj = selectedCriterion.scores?.[l.asin];
              if (!scoreObj) return null;
              const { bg, color } = scoreColor(scoreObj.score);
              return (
                <div key={l.asin} style={{ padding: 14, borderRadius: 8, background: 'var(--bg-card2)', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ fontSize: 12, fontWeight: 500, color: l.asin === target_asin ? 'var(--accent)' : 'var(--text)' }}>
                      {l.asin === target_asin ? '⬛ YOUR LISTING' : (l.brand || l.asin).slice(0, 20)}
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color }}>{scoreObj.score}/10</div>
                  </div>
                  <div className="score-bar">
                    <div className="score-fill" style={{ width: `${scoreObj.score * 10}%`, background: color }} />
                  </div>
                  {scoreObj.key_phrases && (
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 8 }}>
                      {scoreObj.key_phrases.map((p, i) => (
                        <span key={i} style={{ fontSize: 11, padding: '2px 8px', borderRadius: 12, background: bg, color, border: `1px solid ${color}33` }}>
                          "{p}"
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Legend */}
      <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-muted)' }}>
        {[{ label: '8-10 Strong', color: '#4ade80' }, { label: '6-7 Average', color: '#fbbf24' }, { label: '1-5 Weak', color: '#f87171' }].map(l => (
          <span key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: l.color, display: 'inline-block', opacity: 0.7 }} />
            {l.label}
          </span>
        ))}
      </div>
    </div>
  );
}
