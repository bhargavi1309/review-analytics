import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import AnalysisPage from './pages/AnalysisPage';

const DEMO_DATA = {"target_asin":"B08N5WRWNW","listings":[{"asin":"B08N5WRWNW","title":"Ancient Nutrition Multi Collagen Protein — Unflavored, 45 Servings","brand":"Ancient Nutrition","rating":4.4,"ratings_total":12847,"price":49.95,"bsr":312,"category":"Health & Household","main_image":"","estimated_revenue":{"estimated_sales":750,"estimated_revenue":37462,"confidence":"high"},"review_count_scraped":200,"is_target":true},{"asin":"B07WKBY3H1","title":"Vital Proteins Collagen Peptides Powder — Unflavored, 20 oz","brand":"Vital Proteins","rating":4.6,"ratings_total":98234,"price":43.00,"bsr":48,"category":"Health & Household","main_image":"","estimated_revenue":{"estimated_sales":3000,"estimated_revenue":129000,"confidence":"high"},"review_count_scraped":200,"is_target":false},{"asin":"B01LX8KRMM","title":"Sports Research Collagen Peptides — Hydrolyzed Protein, 16 oz","brand":"Sports Research","rating":4.5,"ratings_total":54012,"price":32.95,"bsr":89,"category":"Health & Household","main_image":"","estimated_revenue":{"estimated_sales":1500,"estimated_revenue":49425,"confidence":"high"},"review_count_scraped":200,"is_target":false},{"asin":"B07QH9BX8S","title":"Garden of Life Grass Fed Collagen Beauty Powder — Vanilla","brand":"Garden of Life","rating":4.3,"ratings_total":8921,"price":37.49,"bsr":540,"category":"Health & Household","main_image":"","estimated_revenue":{"estimated_sales":500,"estimated_revenue":18745,"confidence":"high"},"review_count_scraped":180,"is_target":false},{"asin":"B00KCJYFLG","title":"Great Lakes Collagen Hydrolysate — Unflavored, 16 oz","brand":"Great Lakes","rating":4.5,"ratings_total":24503,"price":27.00,"bsr":198,"category":"Health & Household","main_image":"","estimated_revenue":{"estimated_sales":750,"estimated_revenue":20250,"confidence":"high"},"review_count_scraped":200,"is_target":false},{"asin":"B07QJL3FGT","title":"NeoCell Super Collagen Powder — Type 1 & 3, 7 oz","brand":"NeoCell","rating":4.3,"ratings_total":18654,"price":18.99,"bsr":320,"category":"Health & Household","main_image":"","estimated_revenue":{"estimated_sales":750,"estimated_revenue":14242,"confidence":"high"},"review_count_scraped":190,"is_target":false}],"analysis":{"purchase_criteria":[{"criterion":"Mixability & Texture","importance":"high","description":"Customers demand powders that dissolve completely with no clumps or grittiness, especially in cold liquids.","scores":{"B08N5WRWNW":{"score":7,"sentiment":"positive","key_phrases":["mixes okay in hot coffee","slight grittiness in cold water","no chunks"]},"B07WKBY3H1":{"score":9,"sentiment":"positive","key_phrases":["dissolves perfectly","zero grittiness","works in iced coffee"]},"B01LX8KRMM":{"score":8,"sentiment":"positive","key_phrases":["mixes well","smooth texture","no clumps"]},"B07QH9BX8S":{"score":7,"sentiment":"neutral","key_phrases":["vanilla adds flavor","slight foam","blends fine"]},"B00KCJYFLG":{"score":6,"sentiment":"neutral","key_phrases":["needs stirring","dissolves in hot","clumpy cold"]},"B07QJL3FGT":{"score":5,"sentiment":"negative","key_phrases":["clumps badly","needs blender","gritty aftertaste"]}}},{"criterion":"Taste & Odor Neutrality","importance":"high","description":"For unflavored products, buyers are extremely sensitive to any off-taste or animal smell.","scores":{"B08N5WRWNW":{"score":8,"sentiment":"positive","key_phrases":["truly tasteless","no weird smell","coffee unaffected"]},"B07WKBY3H1":{"score":8,"sentiment":"positive","key_phrases":["no taste","odorless","perfect in coffee"]},"B01LX8KRMM":{"score":9,"sentiment":"positive","key_phrases":["completely neutral","zero flavor","doesn't change drinks"]},"B07QH9BX8S":{"score":6,"sentiment":"neutral","key_phrases":["vanilla flavored","sweet","not for savory"]},"B00KCJYFLG":{"score":7,"sentiment":"neutral","key_phrases":["slight bovine smell","fades on mixing","tolerable"]},"B07QJL3FGT":{"score":5,"sentiment":"negative","key_phrases":["fishy smell","weird aftertaste","off-putting"]}}},{"criterion":"Visible Results & Efficacy","importance":"high","description":"Buyers want tangible proof — joint pain relief, skin improvement, nail and hair growth — within 4–8 weeks.","scores":{"B08N5WRWNW":{"score":7,"sentiment":"positive","key_phrases":["joints feel better","skin looks younger","noticed in 6 weeks"]},"B07WKBY3H1":{"score":8,"sentiment":"positive","key_phrases":["hair grew faster","nails stronger","skin glowing"]},"B01LX8KRMM":{"score":8,"sentiment":"positive","key_phrases":["knee pain gone","athletic recovery","muscle support"]},"B07QH9BX8S":{"score":7,"sentiment":"positive","key_phrases":["beauty benefits","skin improvement","collagen boost"]},"B00KCJYFLG":{"score":7,"sentiment":"neutral","key_phrases":["gradual improvement","hard to tell","joint support"]},"B07QJL3FGT":{"score":5,"sentiment":"neutral","key_phrases":["mixed results","some saw nothing","needs longer use"]}}},{"criterion":"Value for Money","importance":"medium","description":"Customers compare cost-per-serving and expect premium prices to justify higher collagen content.","scores":{"B08N5WRWNW":{"score":5,"sentiment":"negative","key_phrases":["expensive per serving","other brands cheaper","wish it cost less"]},"B07WKBY3H1":{"score":6,"sentiment":"neutral","key_phrases":["pricey but worth it","premium quality","too expensive"]},"B01LX8KRMM":{"score":8,"sentiment":"positive","key_phrases":["great price","cost effective","best value"]},"B07QH9BX8S":{"score":6,"sentiment":"neutral","key_phrases":["organic premium","small container","worth price"]},"B00KCJYFLG":{"score":9,"sentiment":"positive","key_phrases":["best price per oz","affordable","bulk value"]},"B07QJL3FGT":{"score":8,"sentiment":"positive","key_phrases":["affordable","budget friendly","cheap and effective"]}}},{"criterion":"Sourcing & Certifications","importance":"medium","description":"Health-conscious buyers scrutinize grass-fed, pasture-raised, non-GMO, and third-party certifications.","scores":{"B08N5WRWNW":{"score":9,"sentiment":"positive","key_phrases":["grass-fed certified","non-GMO verified","clean label"]},"B07WKBY3H1":{"score":9,"sentiment":"positive","key_phrases":["grass-fed","pasture raised","trusted brand"]},"B01LX8KRMM":{"score":8,"sentiment":"positive","key_phrases":["grass-fed","NSF certified","clean ingredients"]},"B07QH9BX8S":{"score":10,"sentiment":"positive","key_phrases":["organic certified","USDA organic","clean sourcing"]},"B00KCJYFLG":{"score":7,"sentiment":"neutral","key_phrases":["grass-fed","no added hormones","decent sourcing"]},"B07QJL3FGT":{"score":5,"sentiment":"negative","key_phrases":["unclear sourcing","no certifications listed","suspicious"]}}}],"target_gaps":[{"gap":"Price-per-serving is 35% higher than category average with no clear justification in listing copy","opportunity":"Add a cost-per-serving callout in bullets showing daily cost (~$1.11/day). Lead with multi-collagen type advantage as value justification.","impact":"high"},{"gap":"Cold-liquid mixability complaints appear in 12% of reviews","opportunity":"Add a bullet: 'Stir 30 sec in cold, blend 10 sec for iced drinks' — sets expectations and reduces negative reviews.","impact":"high"},{"gap":"Zero athlete/sports positioning — competitors like Sports Research are capturing the fitness buyer","opportunity":"Add a secondary use case targeting joint recovery for active adults in A+ content and bullets.","impact":"medium"},{"gap":"Scoop is consistently buried in powder (15 mentions)","opportunity":"Tape the scoop to the inside of the lid — costs less than $0.02/unit. This alone could reduce 2-3 star reviews by ~8%.","impact":"medium"}],"target_strengths":[{"strength":"Multi-collagen type formula (I, II, III, V, X)","description":"Unique in the category — competitors mostly offer single-type. Customers who discover this become loyal."},{"strength":"Clean label with strong certifications","description":"Grass-fed, non-GMO, and Paleo/Keto certified. Scores highest in sourcing criteria vs all competitors."},{"strength":"Neutral taste in hot beverages","description":"Consistently praised for not affecting coffee flavor — a key daily-habit purchase trigger."}],"market_insights":{"top_complaint_themes":["Clumping in cold liquids","High price vs competitors","No visible results after 30 days"],"top_praise_themes":["Improved joint pain and mobility","Faster nail and hair growth","Mixes well in morning coffee"],"market_summary":"The collagen supplement market is dominated by 2-3 household brands who compete primarily on price-per-serving and mixability. Health-conscious buyers research sourcing certifications carefully, but daily-habit convenience ultimately drives repeat purchase more than ingredient quality.","whitespace_opportunity":"No competitor has launched a flavored collagen targeting savory use cases. A bone-broth flavored variant would be distinctive and own a new use occasion."},"competitor_rankings":[{"asin":"B07WKBY3H1","overall_score":9,"why":"Category leader with brand recognition, excellent mixability, and massive review volume."},{"asin":"B01LX8KRMM","overall_score":8,"why":"Best value and sports positioning; rapidly gaining share from fitness-focused buyers."},{"asin":"B08N5WRWNW","overall_score":7,"why":"Strong sourcing and unique multi-collagen formula but hampered by price perception and cold-liquid complaints."},{"asin":"B07QH9BX8S","overall_score":7,"why":"Organic positioning wins premium buyers; limited by small canister size and niche flavor."},{"asin":"B00KCJYFLG","overall_score":6,"why":"Price leader but outdated branding and packaging hurt conversion."},{"asin":"B07QJL3FGT","overall_score":4,"why":"Cheapest option but off-taste and packaging problems create high return rate."}]}};

export default function App() {
  const [view, setView] = useState('landing');
  const [analysisData, setAnalysisData] = useState(null);
  const [loadingState, setLoadingState] = useState(null);

  const handleAnalyze = async ({ asin, rainforestKey, claudeKey, demo }) => {
    setLoadingState({ message: 'Starting analysis...', progress: 0 });
    setView('loading');

    if (demo) {
      // Load demo data directly — no backend call needed
      setTimeout(() => {
        const data = { ...DEMO_DATA, target_asin: asin || 'B08N5WRWNW' };
        setAnalysisData(data);
        setView('results');
      }, 800);
      return;
    }

    // Stream real analysis
    try {
      const res = await fetch('http://localhost:8000/analyze/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ asin, rainforest_api_key: rainforestKey, claude_api_key: claudeKey }),
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const text = decoder.decode(value);
        const lines = text.split('\n').filter(l => l.startsWith('data: '));
        for (const line of lines) {
          try {
            const event = JSON.parse(line.slice(6));
            if (event.step === 'complete') {
              setAnalysisData({ ...event.data, target_asin: asin });
              setView('results');
            } else if (event.step === 'error') {
              setLoadingState({ message: event.message, progress: -1 });
            } else {
              setLoadingState({ message: event.message, progress: event.progress || 0 });
            }
          } catch {}
        }
      }
    } catch (e) {
      setLoadingState({ message: `Connection error: ${e.message}`, progress: -1 });
    }
  };

  if (view === 'loading') {
    return <LoadingView state={loadingState} onBack={() => setView('landing')} />;
  }
  if (view === 'results' && analysisData) {
    return <AnalysisPage data={analysisData} onBack={() => setView('landing')} />;
  }
  return <LandingPage onAnalyze={handleAnalyze} />;
}

function LoadingView({ state, onBack }) {
  const isError = state?.progress === -1;
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 32, padding: 24 }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, marginBottom: 8 }}>
          {isError ? '⚠ Analysis Failed' : 'Analyzing...'}
        </div>
        <div style={{ color: 'var(--text-muted)', marginBottom: 32, maxWidth: 440 }}>{state?.message}</div>
        {!isError && (
          <div style={{ width: 360, maxWidth: '100%' }}>
            <div className="score-bar">
              <div className="score-fill" style={{ width: `${state?.progress || 0}%`, background: 'var(--accent)' }} />
            </div>
            <div style={{ color: 'var(--text-dim)', fontSize: 13, marginTop: 8 }}>{state?.progress || 0}%</div>
          </div>
        )}
        {isError && <button className="btn btn-ghost" onClick={onBack}>← Go back</button>}
      </div>
      {!isError && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 400 }}>
          {['Scraping reviews', 'Finding competitors', 'Running Claude analysis', 'Estimating revenue'].map((step, i) => (
            <div key={i} style={{ padding: '4px 12px', borderRadius: 20, background: 'var(--bg-card)', border: '1px solid var(--border)', fontSize: 12, color: 'var(--text-muted)' }}>{step}</div>
          ))}
        </div>
      )}
    </div>
  );
}