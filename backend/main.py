from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import httpx
import asyncio
import json
import os
import re
from typing import Optional
from analyzer import analyze_reviews_with_claude, estimate_revenue
from scraper import scrape_listing, find_competitors

app = FastAPI(title="Amazon Review Analytics API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalysisRequest(BaseModel):
    asin: str
    rainforest_api_key: str
    claude_api_key: str
    max_competitors: Optional[int] = 9


@app.get("/")
def root():
    return {"status": "ok", "message": "Amazon Review Analytics API"}


@app.post("/analyze/stream")
async def analyze_stream(req: AnalysisRequest):
    """Stream analysis progress as server-sent events."""

    async def event_generator():
        try:
            # Step 1: Scrape main listing
            yield f"data: {json.dumps({'step': 'scraping', 'message': f'Scraping your listing {req.asin}...', 'progress': 5})}\n\n"
            
            main_listing = await scrape_listing(req.asin, req.rainforest_api_key)
            if not main_listing:
                yield f"data: {json.dumps({'step': 'error', 'message': 'Could not fetch listing. Check your ASIN.'})}\n\n"
                return

            yield f"data: {json.dumps({'step': 'scraping', 'message': f'Found: {main_listing[\"title\"][:60]}...', 'progress': 10})}\n\n"

            # Step 2: Find competitors
            yield f"data: {json.dumps({'step': 'competitors', 'message': 'Finding top competitors...', 'progress': 15})}\n\n"
            
            competitor_asins = await find_competitors(
                req.asin, main_listing["category"], req.rainforest_api_key, req.max_competitors
            )
            
            yield f"data: {json.dumps({'step': 'competitors', 'message': f'Found {len(competitor_asins)} competitors', 'progress': 20})}\n\n"

            # Step 3: Scrape all listings + reviews
            all_listings = [main_listing]
            total = len(competitor_asins)
            
            for i, comp_asin in enumerate(competitor_asins):
                progress = 20 + int((i / total) * 40)
                yield f"data: {json.dumps({'step': 'scraping', 'message': f'Scraping competitor {i+1}/{total}: {comp_asin}', 'progress': progress})}\n\n"
                
                comp_listing = await scrape_listing(comp_asin, req.rainforest_api_key)
                if comp_listing:
                    all_listings.append(comp_listing)
                
                await asyncio.sleep(0.3)  # Rate limiting

            yield f"data: {json.dumps({'step': 'analyzing', 'message': f'Scraped {len(all_listings)} listings with reviews. Sending to Claude...', 'progress': 62})}\n\n"

            # Step 4: Claude analysis
            yield f"data: {json.dumps({'step': 'analyzing', 'message': 'Claude is identifying purchase criteria and gaps...', 'progress': 70})}\n\n"
            
            analysis = await analyze_reviews_with_claude(all_listings, req.asin, req.claude_api_key)

            yield f"data: {json.dumps({'step': 'analyzing', 'message': 'Estimating monthly revenues...', 'progress': 88})}\n\n"

            # Step 5: Revenue estimates
            for listing in all_listings:
                listing["estimated_revenue"] = estimate_revenue(
                    listing.get("bsr", 0), listing.get("price", 0), listing.get("category", "")
                )

            yield f"data: {json.dumps({'step': 'complete', 'message': 'Analysis complete!', 'progress': 100, 'data': {'listings': all_listings, 'analysis': analysis}})}\n\n"

        except Exception as e:
            yield f"data: {json.dumps({'step': 'error', 'message': str(e)})}\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"}
    )


@app.post("/analyze/demo")
async def analyze_demo(req: AnalysisRequest):
    """Return mock data for demo/testing without real API calls."""
    from demo_data import get_demo_data
    return get_demo_data(req.asin)


@app.get("/analyze/demo/{asin}")
async def analyze_demo_get(asin: str):
    """GET version of demo endpoint."""
    from demo_data import get_demo_data
    return get_demo_data(asin)
