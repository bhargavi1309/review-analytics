import React, { useState } from 'react';

const DEMO_ASIN = 'B08N5WRWNW';

export default function LandingPage({ onAnalyze }) {
  const [asin, setAsin] = useState('');
  const [rainforestKey, setRainforestKey] = useState('');
  const [claudeKey, setClaudeKey] = useState('');
  const [showKeys, setShowKeys] = useState(false);

  const handleDemo = () => {
    onAnalyze({ asin: DEMO_ASIN, demo: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!asin.trim()) return;
    const cleanAsin = asin.trim().toUpperCase();
    onAnalyze({ asin: cleanAsin, rainforestKey, claudeKey, demo: false });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Nav */}
      <nav style={{ padding: '20px 40px', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '-0.02em' }}>
          Review<span style={{ color: 'var(--accent)' }}>Lens</span>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ fontSize: 13, padding: '7px 14px' }}>
            GitHub
          </a>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 24px' }}>
        
        {/* Badge */}
        <div style={{ marginBottom: 24, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 20, background: 'rgba(255,107,53,0.08)', border: '1px solid rgba(255,107,53,0.2)', fontSize: 13, color: 'var(--accent)' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          Powered by Claude AI + Rainforest API
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 800, letterSpacing: '-0.03em', textAlign: 'center', lineHeight: 1.05, marginBottom: 20, maxWidth: 780 }}>
          X-ray any Amazon<br />
          <span style={{ color: 'var(--accent)' }}>product market</span>
        </h1>

        <p style={{ color: 'var(--text-muted)', fontSize: 18, textAlign: 'center', maxWidth: 520, marginBottom: 48, lineHeight: 1.7 }}>
          Paste an Amazon ASIN. Get a full competitive breakdown — purchase criteria, sentiment, estimated revenues, and gaps your listing needs to win.
        </p>

        {/* Input form */}
        <div className="card" style={{ width: '100%', maxWidth: 560, padding: 32 }}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 8, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Your Amazon ASIN
              </label>
              <input
                value={asin}
                onChange={e => setAsin(e.target.value)}
                placeholder="e.g. B08N5WRWNW"
                style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, letterSpacing: '0.04em' }}
              />
              <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 6 }}>
                Find your ASIN in the Amazon product URL or on the listing page
              </div>
            </div>

            <div
              onClick={() => setShowKeys(!showKeys)}
              style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', color: 'var(--text-muted)', fontSize: 13, marginBottom: showKeys ? 16 : 0, userSelect: 'none' }}
            >
              <span style={{ transition: 'transform 0.2s', display: 'inline-block', transform: showKeys ? 'rotate(90deg)' : 'none' }}>▶</span>
              Add API keys for live analysis (optional)
            </div>

            {showKeys && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16, padding: 16, background: 'var(--bg-card2)', borderRadius: 8, border: '1px solid var(--border)' }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 500, marginBottom: 6, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Rainforest API Key
                  </label>
                  <input type="password" value={rainforestKey} onChange={e => setRainforestKey(e.target.value)} placeholder="rf_••••••••" />
                  <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 4 }}>
                    Get a free trial at <a href="https://www.rainforestapi.com" target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>rainforestapi.com</a>
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 500, marginBottom: 6, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Claude API Key
                  </label>
                  <input type="password" value={claudeKey} onChange={e => setClaudeKey(e.target.value)} placeholder="sk-ant-••••••••" />
                  <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 4 }}>
                    Get yours at <a href="https://console.anthropic.com" target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>console.anthropic.com</a>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10 }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', padding: '13px 20px' }} disabled={!asin.trim()}>
                Analyze Listing →
              </button>
              <button type="button" className="btn btn-ghost" onClick={handleDemo} style={{ whiteSpace: 'nowrap' }}>
                Try Demo
              </button>
            </div>
          </form>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 40, marginTop: 56, flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { num: '1000+', label: 'Reviews analyzed' },
            { num: '10', label: 'Listings compared' },
            { num: '5-8', label: 'Purchase criteria' },
            { num: '$', label: 'Revenue estimates' },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--accent)' }}>{s.num}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
