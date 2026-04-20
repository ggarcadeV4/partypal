from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ScrapedPost(BaseModel):
    """Represents a raw public social media post before filtering."""
    id: str
    platform: str  # "twitter", "instagram", "tiktok"
    text: str
    username: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    hashtags: list[str] = []
    likes: int = 0
    timestamp: datetime = datetime.now()
    url: str = ""


class PartyEvent(BaseModel):
    """A curated event derived from clustering multiple scraped posts."""
    id: str
    title: str
    location: str
    latitude: float
    longitude: float
    distance_miles: Optional[float] = None
    post_count: int = 1
    vibe_score: int = 1  # 1-5 fire emojis
    trending: bool = False
    sources: list[str] = []  # URLs to original posts
    first_seen: datetime = datetime.now()
    last_activity: datetime = datetime.now()


class NearbyQuery(BaseModel):
    """Query parameters for finding events near a location."""
    latitude: float
    longitude: float
    radius_miles: float = 5.0
    limit: int = 20
