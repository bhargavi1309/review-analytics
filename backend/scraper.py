import httpx
import asyncio
from typing import Optional

RAINFOREST_BASE = "https://api.rainforestapi.com/request"


async def scrape_listing(asin: str, api_key: str) -> Optional[dict]:
    """Scrape a full Amazon listing including reviews via Rainforest API."""
    async with httpx.AsyncClient(timeout=30) as client:
        # Fetch product details
        product_params = {
            "api_key": api_key,
            "type": "product",
            "asin": asin,
            "amazon_domain": "amazon.com",
            "include_summarization_attributes": "true",
        }
        product_resp = await client.get(RAINFOREST_BASE, params=product_params)
        product_resp.raise_for_status()
        product_data = product_resp.json()

        product = product_data.get("product", {})
        if not product:
            return None

        # Fetch reviews (multiple pages)
        all_reviews = []
        for page in range(1, 6):  # Up to 5 pages = ~500 reviews
            review_params = {
                "api_key": api_key,
                "type": "reviews",
                "asin": asin,
                "amazon_domain": "amazon.com",
                "page": page,
                "sort_by": "most_recent",
            }
            rev_resp = await client.get(RAINFOREST_BASE, params=review_params)
            if rev_resp.status_code != 200:
                break
            rev_data = rev_resp.json()
            reviews = rev_data.get("reviews", [])
            if not reviews:
                break
            all_reviews.extend(reviews)
            await asyncio.sleep(0.2)

        # Parse out BSR
        bsr = 0
        bestsellers = product.get("bestsellers_rank", [])
        if bestsellers:
            bsr = bestsellers[0].get("rank", 0)

        # Parse price
        price = 0
        buybox = product.get("buybox_winner", {})
        if buybox:
            price_obj = buybox.get("price", {})
            price = price_obj.get("value", 0)

        # Parse rating breakdown
        rating_breakdown = product.get("rating_breakdown", {})

        return {
            "asin": asin,
            "title": product.get("title", "Unknown"),
            "brand": product.get("brand", "Unknown"),
            "rating": product.get("rating", 0),
            "ratings_total": product.get("ratings_total", 0),
            "price": price,
            "bsr": bsr,
            "category": _extract_category(product),
            "images": [img.get("link", "") for img in product.get("images", [])[:3]],
            "main_image": product.get("main_image", {}).get("link", ""),
            "bullet_points": product.get("feature_bullets", []),
            "rating_breakdown": rating_breakdown,
            "reviews": _parse_reviews(all_reviews),
            "review_count_scraped": len(all_reviews),
        }


async def find_competitors(asin: str, category: str, api_key: str, max_count: int = 9) -> list[str]:
    """Find competitor ASINs via search and also-bought data."""
    async with httpx.AsyncClient(timeout=30) as client:
        competitor_asins = []

        # Strategy 1: Also bought / also viewed from product page
        product_params = {
            "api_key": api_key,
            "type": "product",
            "asin": asin,
            "amazon_domain": "amazon.com",
        }
        resp = await client.get(RAINFOREST_BASE, params=product_params)
        if resp.status_code == 200:
            data = resp.json()
            product = data.get("product", {})
            
            # Also bought
            for item in product.get("also_bought", [])[:5]:
                a = item.get("asin")
                if a and a != asin:
                    competitor_asins.append(a)
            
            # Also viewed
            for item in product.get("also_viewed", [])[:5]:
                a = item.get("asin")
                if a and a != asin and a not in competitor_asins:
                    competitor_asins.append(a)

        # Strategy 2: BSR category search
        if len(competitor_asins) < max_count and category:
            search_params = {
                "api_key": api_key,
                "type": "search",
                "search_term": category,
                "amazon_domain": "amazon.com",
                "sort_by": "featured",
            }
            s_resp = await client.get(RAINFOREST_BASE, params=search_params)
            if s_resp.status_code == 200:
                s_data = s_resp.json()
                for item in s_data.get("search_results", []):
                    a = item.get("asin")
                    if a and a != asin and a not in competitor_asins:
                        competitor_asins.append(a)
                    if len(competitor_asins) >= max_count:
                        break

        return competitor_asins[:max_count]


def _extract_category(product: dict) -> str:
    cats = product.get("categories", [])
    if cats:
        return cats[0].get("name", "")
    bs = product.get("bestsellers_rank", [])
    if bs:
        return bs[0].get("category", "")
    return product.get("title", "")[:50]


def _parse_reviews(raw_reviews: list) -> list[dict]:
    parsed = []
    for r in raw_reviews:
        parsed.append({
            "rating": r.get("rating", 0),
            "title": r.get("title", ""),
            "body": r.get("body", ""),
            "verified": r.get("verified_purchase", False),
            "helpful_votes": r.get("helpful_votes", 0),
            "date": r.get("date", {}).get("raw", ""),
        })
    return parsed
