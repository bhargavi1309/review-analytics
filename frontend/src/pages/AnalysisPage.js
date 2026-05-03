import React, { useState } from 'react';
import RevenueTable from '../components/RevenueTable';
import CriteriaHeatmap from '../components/CriteriaHeatmap';
import GapAnalysis from '../components/GapAnalysis';
import MarketInsights from '../components/MarketInsights';
import CompetitorRankings from '../components/CompetitorRankings';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'revenue', label: 'Revenue' },
  { id: 'criteria', label: 'Purchase Criteria' },
  { id: 'gaps', label: 'Gaps & Wins' },
  { id: 'market', label: 'Market Insights' },
];

export default function AnalysisPage({ data, onBack }) {
  const [activeTab, setActiveTab] = useState('overview');
  const { listings, analysis, target_asin } = data;

  const target = listings?.find(l => l.asin === target_asin) || listings?.[0];
  const competitors = listings?.filter(l => l.asin !== target_asin) || [];

  const totalMarketRevenue = listings?.reduce((sum, l) => sum + (l.estimated_revenue?.estimated_revenue || 0), 0);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{ padding: '16px 32px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <button className="btn btn-ghost" onClick={onBack} style={{ fontSize: 13, padding: '6px 12px' }}>
          ← Back
        </button>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18 }}>
          Review<span style={{ color: 'var(--accent)' }}>Lens</span>
        </div>
        <div style={{ marginLeft: 8, color: 'var(--text-muted)', fontSize: 13 }}>
          {target?.title?.slice(0, 60)}…
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <span className="badge badge-medium">{listings?.length} listings</span>
          <span className="badge badge-low">
            ${(totalMarketRevenue / 1000).toFixed(0)}K/mo market
          </span>
        </div>
      </header>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 0, padding: '0 32px', borderBottom: '1px solid var(--border)', overflowX: 'auto' }}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab.id ? '2px solid var(--accent)' : '2px solid transparent',
              color: activeTab === tab.id ? 'var(--text)' : 'var(--text-muted)',
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              fontWeight: activeTab === tab.id ? 500 : 400,
              padding: '14px 20px',
              whiteSpace: 'nowrap',
              transition: 'all 0.15s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '32px', maxWidth: 1280, margin: '0 auto', width: '100%' }}>
        {activeTab === 'overview' && (
          <OverviewTab target={target} competitors={competitors} analysis={analysis} listings={listings} target_asin={target_asin} />
        )}
        {activeTab === 'revenue' && <RevenueTable listings={listings} target_asin={target_asin} />}
        {activeTab === 'criteria' && <CriteriaHeatmap criteria={analysis?.purchase_criteria} listings={listings} target_asin={target_asin} />}
        {activeTab === 'gaps' && <GapAnalysis gaps={analysis?.target_gaps} strengths={analysis?.target_strengths} />}
        {activeTab === 'market' && <MarketInsights insights={analysis?.market_insights} rankings={analysis?.competitor_rankings} listings={listings} />}
      </div>
    </div>
  );
}

function OverviewTab({ target, competitors, analysis, listings, target_asin }) {
  if (!target) return null;
  const topGap = analysis?.target_gaps?.[0];
  const topStrength = analysis?.target_strengths?.[0];
  const rank = analysis?.competitor_rankings?.findIndex(r => r.asin === target_asin);
  const rankDisplay = rank >= 0 ? rank + 1 : 'N/A';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Target product card */}
      <div className="card fade-up" style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
        {target.main_image && (
          <img src={target.main_image} alt={target.title} style={{ width: 80, height: 80, objectFit: 'contain', borderRadius: 8, background: 'white', padding: 4, flexShrink: 0 }} />
        )}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 500, marginBottom: 4 }}>
            YOUR LISTING — {target.asin}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>
            {target.title}
          </div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 14, color: 'var(--text-muted)' }}>
            <span>⭐ {target.rating} ({(target.ratings_total || 0).toLocaleString()} reviews)</span>
            <span>💰 ${target.price}</span>
            <span>📦 BSR #{(target.bsr || 0).toLocaleString()}</span>
            <span>🏆 Rank #{rankDisplay} of {listings?.length}</span>
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--green)' }}>
            ${((target.estimated_revenue?.estimated_revenue || 0) / 1000).toFixed(1)}K
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>est. monthly revenue</div>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
        {[
          { label: 'Competitors', value: competitors.length, sub: 'analyzed', color: 'var(--blue)' },
          { label: 'Reviews scraped', value: listings?.reduce((s, l) => s + (l.review_count_scraped || 0), 0)?.toLocaleString(), sub: 'across all listings', color: 'var(--accent)' },
          { label: 'Purchase criteria', value: analysis?.purchase_criteria?.length || 0, sub: 'identified by Claude', color: 'var(--accent2)' },
          { label: 'Gaps found', value: analysis?.target_gaps?.length || 0, sub: 'actionable fixes', color: 'var(--amber)' },
        ].map((kpi, i) => (
          <div key={i} className="card fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, color: kpi.color, lineHeight: 1 }}>
              {kpi.value}
            </div>
            <div style={{ fontWeight: 500, marginTop: 4 }}>{kpi.label}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Top gap + strength */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {topGap && (
          <div className="card fade-up" style={{ borderColor: 'rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.04)' }}>
            <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#f87171', marginBottom: 10 }}>
              🔴 Top Gap to Fix
            </div>
            <div style={{ fontWeight: 500, marginBottom: 8, lineHeight: 1.4 }}>{topGap.gap}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>{topGap.opportunity}</div>
            <div style={{ marginTop: 12 }}>
              <span className={`badge badge-${topGap.impact}`}>{topGap.impact} impact</span>
            </div>
          </div>
        )}
        {topStrength && (
          <div className="card fade-up" style={{ borderColor: 'rgba(34,197,94,0.2)', background: 'rgba(34,197,94,0.04)' }}>
            <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4ade80', marginBottom: 10 }}>
              🟢 Top Strength
            </div>
            <div style={{ fontWeight: 500, marginBottom: 8, lineHeight: 1.4 }}>{topStrength.strength}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>{topStrength.description}</div>
          </div>
        )}
      </div>

      {/* Market summary */}
      {analysis?.market_insights?.market_summary && (
        <div className="card fade-up" style={{ borderLeft: '3px solid var(--accent)', borderRadius: '0 12px 12px 0' }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent)', marginBottom: 10 }}>
            Claude's Market Read
          </div>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
            {analysis.market_insights.market_summary}
          </p>
          {analysis.market_insights.whitespace_opportunity && (
            <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(255,107,53,0.06)', borderRadius: 8, fontSize: 14 }}>
              <strong style={{ color: 'var(--accent)' }}>Whitespace:</strong>{' '}
              <span style={{ color: 'var(--text-muted)' }}>{analysis.market_insights.whitespace_opportunity}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
