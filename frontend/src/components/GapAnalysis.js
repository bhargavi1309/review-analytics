import React from 'react';

export default function GapAnalysis({ gaps, strengths }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      {/* Gaps */}
      <div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Gaps to Fix</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 20 }}>
          Where your listing falls behind competitors — ranked by revenue impact.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {gaps?.map((gap, i) => (
            <div key={i} className="card fade-up" style={{ animationDelay: `${i * 0.06}s`, display: 'flex', gap: 20, alignItems: 'flex-start' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--text-dim)', minWidth: 36 }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
                  <div style={{ fontWeight: 600, fontSize: 16, lineHeight: 1.3 }}>{gap.gap}</div>
                  <span className={`badge badge-${gap.impact}`}>{gap.impact} impact</span>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <div style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }}>💡</div>
                  <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7, padding: '10px 14px', background: 'rgba(255,107,53,0.05)', borderRadius: 8, border: '1px solid rgba(255,107,53,0.1)', flex: 1 }}>
                    <strong style={{ color: 'var(--accent)', fontWeight: 500 }}>Fix:</strong> {gap.opportunity}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths */}
      <div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Your Strengths</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 20 }}>
          What your listing does better than competitors — protect and double down on these.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
          {strengths?.map((s, i) => (
            <div key={i} className="card fade-up" style={{ animationDelay: `${i * 0.06}s`, borderColor: 'rgba(34,197,94,0.2)', background: 'rgba(34,197,94,0.03)' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ fontSize: 22 }}>✅</div>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 6, color: '#4ade80' }}>{s.strength}</div>
                  <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6 }}>{s.description}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
