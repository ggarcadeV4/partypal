"""
Party Pal – Scraper API
=======================
FastAPI microservice that ingests public social media posts,
filters them for party-related content, and serves curated
events to the mobile app.

Run:
    cd scraper
    pip install -r requirements.txt
    uvicorn main:app --reload

Endpoints:
    GET  /                  → Health check
    GET  /events            → All curated party events
    GET  /events/nearby     → Events near a location (lat, lng, radius)
    POST /scrape            → Trigger a scrape cycle (mock)
"""

import math
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware

from scraper import scrape_public_posts, filter_party_posts, build_events_from_posts
from models import PartyEvent

app = FastAPI(
    title="Party Pal Scraper API",
    description="Ingests public social media posts and serves curated party events.",
    version="0.1.0",
)

# Allow the mobile app to connect from any origin during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory event cache (in production: Redis)
cached_events: list[dict] = []


def haversine_miles(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Calculate distance between two coordinates in miles."""
    R = 3958.8  # Earth radius in miles
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (
        math.sin(dlat / 2) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(dlon / 2) ** 2
    )
    return R * 2 * math.asin(math.sqrt(a))


@app.on_event("startup")
async def startup_scrape():
    """Run an initial scrape on startup to populate the cache."""
    global cached_events
    raw_posts = scrape_public_posts()
    party_posts = filter_party_posts(raw_posts)
    cached_events = build_events_from_posts(party_posts)
    print(f"✅ Startup scrape complete: {len(raw_posts)} raw → {len(party_posts)} party → {len(cached_events)} events")


@app.get("/")
async def health():
    return {
        "status": "ok",
        "service": "Party Pal Scraper API",
        "events_cached": len(cached_events),
    }


@app.get("/events")
async def get_all_events():
    """Return all cached party events."""
    return {
        "count": len(cached_events),
        "events": cached_events,
    }


@app.get("/events/nearby")
async def get_nearby_events(
    lat: float = Query(..., description="Latitude of the user"),
    lng: float = Query(..., description="Longitude of the user"),
    radius: float = Query(5.0, description="Search radius in miles"),
    limit: int = Query(20, description="Max events to return"),
):
    """Return events within a radius of the given coordinates."""
    nearby = []
    for event in cached_events:
        dist = haversine_miles(lat, lng, event["latitude"], event["longitude"])
        if dist <= radius:
            event_copy = {**event, "distance_miles": round(dist, 2)}
            nearby.append(event_copy)

    # Sort by distance
    nearby.sort(key=lambda e: e["distance_miles"])

    return {
        "count": len(nearby[:limit]),
        "center": {"latitude": lat, "longitude": lng},
        "radius_miles": radius,
        "events": nearby[:limit],
    }


@app.post("/scrape")
async def trigger_scrape():
    """Manually trigger a scrape cycle (mock)."""
    global cached_events
    raw_posts = scrape_public_posts()
    party_posts = filter_party_posts(raw_posts)
    cached_events = build_events_from_posts(party_posts)

    return {
        "status": "scrape_complete",
        "raw_posts_found": len(raw_posts),
        "party_posts_filtered": len(party_posts),
        "events_created": len(cached_events),
    }
