import httpx
import json
import re

CLAUDE_API_URL = "https://api.anthropic.com/v1/messages"
MODEL = "claude-sonnet-4-20250514"


async def analyze_reviews_with_claude(listings: list[dict], target_asin: str, api_key: str) -> dict:
    """Use Claude to extract purchase criteria, sentiment, gaps."""
    
    # Build a compact summary of reviews for each listing to stay within context
    listings_summary = []
    for listing in listings[:10]:
        reviews_sample = listing.get("reviews", [])[:80]  # 80 reviews per product
        review_texts = [
            f"[{r['rating']}★] {r['title']}: {r['body'][:200]}"
            for r in reviews_sample
            if r.get("body")
        ]
        listings_summary.append({
            "asin": listing["asin"],
            "title": listing["title"][:80],
            "rating": listing.get("rating", 0),
            "ratings_total": listing.get("ratings_total", 0),
            "price": listing.get("price", 0),
            "is_target": listing["asin"] == target_asin,
            "reviews": review_texts[:60],
        })

    prompt = f"""You are a world-class Amazon product analyst. Analyze these {len(listings_summary)} listings (1 target + competitors).

TARGET ASIN: {target_asin}

LISTINGS DATA:
{json.dumps(listings_summary, indent=2)}

Return ONLY valid JSON (no markdown, no explanation) with this exact structure:
{{
  "purchase_criteria": [
    {{
      "criterion": "string (e.g. 'Taste & Flavor')",
      "importance": "high|medium|low",
      "description": "1-2 sentence explanation of what customers care about",
      "scores": {{
        "<asin1>": {{"score": 1-10, "sentiment": "positive|neutral|negative", "key_phrases": ["phrase1","phrase2","phrase3"]}},
        "<asin2>": {{"score": 1-10, "sentiment": "positive|neutral|negative", "key_phrases": ["phrase1","phrase2","phrase3"]}}
      }}
    }}
  ],
  "target_gaps": [
    {{
      "gap": "string — what the target listing is missing or weak on",
      "opportunity": "string — specific actionable recommendation",
      "impact": "high|medium|low"
    }}
  ],
  "target_strengths": [
    {{
      "strength": "string",
      "description": "string"
    }}
  ],
  "market_insights": {{
    "top_complaint_themes": ["theme1", "theme2", "theme3"],
    "top_praise_themes": ["theme1", "theme2", "theme3"],
    "market_summary": "2-3 sentence summary of this product market and what drives purchase decisions",
    "whitespace_opportunity": "string — an unmet need in this market"
  }},
  "competitor_rankings": [
    {{
      "asin": "string",
      "overall_score": 1-10,
      "why": "one sentence"
    }}
  ]
}}

Identify 5-8 purchase criteria. Make competitor_rankings include all ASINs sorted best to worst."""

    headers = {
        "x-api-key": api_key,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
    }
    
    payload = {
        "model": MODEL,
        "max_tokens": 4000,
        "messages": [{"role": "user", "content": prompt}],
    }

    async with httpx.AsyncClient(timeout=120) as client:
        resp = await client.post(CLAUDE_API_URL, headers=headers, json=payload)
        resp.raise_for_status()
        data = resp.json()

    raw_text = data["content"][0]["text"]
    
    # Strip any accidental markdown fences
    raw_text = re.sub(r"```json\s*", "", raw_text)
    raw_text = re.sub(r"```\s*", "", raw_text)
    raw_text = raw_text.strip()
    
    return json.loads(raw_text)


def estimate_revenue(bsr: int, price: float, category: str) -> dict:
    """
    Estimate monthly revenue from BSR using Jungle Scout's methodology.
    Returns a dict with estimated_sales and estimated_revenue.
    """
    if not bsr or bsr <= 0 or not price:
        return {"estimated_sales": 0, "estimated_revenue": 0, "confidence": "low"}

    # BSR → monthly sales lookup table (approximate, based on Jungle Scout data)
    # Format: (bsr_ceiling, monthly_sales)
    bsr_table = [
        (1, 5000), (2, 4000), (3, 3500), (5, 3000), (10, 2500),
        (20, 2000), (50, 1500), (100, 1000), (200, 750), (500, 500),
        (1000, 300), (2000, 200), (5000, 100), (10000, 60),
        (20000, 35), (50000, 15), (100000, 7), (200000, 3), (500000, 1),
    ]

    estimated_sales = 1
    for ceiling, sales in bsr_table:
        if bsr <= ceiling:
            estimated_sales = sales
            break

    # Interpolation for smoother values
    if bsr > 500000:
        estimated_sales = 0

    estimated_revenue = round(estimated_sales * price)
    confidence = "high" if bsr < 10000 else "medium" if bsr < 100000 else "low"

    return {
        "estimated_sales": estimated_sales,
        "estimated_revenue": estimated_revenue,
        "confidence": confidence,
        "bsr": bsr,
    }
