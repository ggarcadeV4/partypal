"""
Mock Scraper Module
===================
Simulates ingestion of public social media posts.
In production, this would connect to:
  - Twitter/X API v2
  - Instagram Basic Display / Graph API
  - TikTok Research API
  - Public hashtag RSS feeds

For now, it returns realistic mock data to test the pipeline.
"""

import uuid
import random
from datetime import datetime, timedelta
from models import ScrapedPost
from nlp_filter import is_party_post, calculate_party_score, extract_event_title

# =============================================
# Mock data simulating public social media posts
# near ASU Tempe campus (33.4242, -111.9281)
# =============================================

MOCK_RAW_POSTS = [
    ScrapedPost(
        id=str(uuid.uuid4()),
        platform="twitter",
        text="🎉 Syllabus week kickoff at the DSP house tonight!! Doors at 10pm, ratio only #ASUParty #SyllabusWeek",
        username="@partyking_asu",
        latitude=33.4195,
        longitude=-111.9340,
        hashtags=["#ASUParty", "#SyllabusWeek"],
        likes=142,
        url="https://twitter.com/partyking_asu/status/mock1",
    ),
    ScrapedPost(
        id=str(uuid.uuid4()),
        platform="instagram",
        text="State Street is ALIVE tonight 🔥🔥 Block party going crazy rn",
        username="@tempe_nightlife",
        latitude=33.4255,
        longitude=-111.9400,
        hashtags=["#StateStreet", "#ASUNightlife", "#BlockParty"],
        likes=387,
        url="https://instagram.com/p/mock2",
    ),
    ScrapedPost(
        id=str(uuid.uuid4()),
        platform="twitter",
        text="Chill vibes at The Lighthouse tonight, come thru if you want a lowkey night 🍻",
        username="@lighthouse_tempe",
        latitude=33.4310,
        longitude=-111.9220,
        hashtags=["#TheLighthouse", "#Tempe"],
        likes=45,
        url="https://twitter.com/lighthouse_tempe/status/mock3",
    ),
    ScrapedPost(
        id=str(uuid.uuid4()),
        platform="instagram",
        text="DJ @spinmaster on the rooftop tonight 🎶💃 Downtown loft, 5th floor. Starts at 11pm. FREE before midnight!",
        username="@dtphx_events",
        latitude=33.4480,
        longitude=-111.9265,
        hashtags=["#RooftopParty", "#DJSet", "#Phoenix"],
        likes=231,
        url="https://instagram.com/p/mock4",
    ),
    ScrapedPost(
        id=str(uuid.uuid4()),
        platform="twitter",
        text="KAT BID DAY BASH 🎊🎀 Sorority Row East Wing - pullup!! #BidDay #KappaAlphaTheta",
        username="@kat_asu",
        latitude=33.4205,
        longitude=-111.9310,
        hashtags=["#BidDay", "#KappaAlphaTheta", "#ASU"],
        likes=198,
        url="https://twitter.com/kat_asu/status/mock5",
    ),
    ScrapedPost(
        id=str(uuid.uuid4()),
        platform="instagram",
        text="Late night karaoke on Mill Ave! 🎤🍺 $2 wells until midnight",
        username="@millavebar",
        latitude=33.4260,
        longitude=-111.9395,
        hashtags=["#MillAve", "#Karaoke", "#DrinkSpecials"],
        likes=89,
        url="https://instagram.com/p/mock6",
    ),
    # Car & motorcycle event posts
    ScrapedPost(
        id=str(uuid.uuid4()),
        platform="instagram",
        text="🏎️ Import Night at the Pavilions! JDM, euro, and exotic builds welcome. Clean builds only – no burnouts. Free entry, food trucks on site! #CarMeet #JDM #ImportNight",
        username="@az_car_meets",
        latitude=33.4370,
        longitude=-111.9270,
        hashtags=["#CarMeet", "#JDM", "#ImportNight", "#AZCars"],
        likes=312,
        url="https://instagram.com/p/carmeet1",
    ),
    ScrapedPost(
        id=str(uuid.uuid4()),
        platform="twitter",
        text="🚴 Friday night bike cruise! Meet at Tempe Town Lake trailhead at 9pm. 15-mile loop through downtown 🍺 All skill levels welcome. Bring lights!",
        username="@tempe_bikers",
        latitude=33.4315,
        longitude=-111.9420,
        hashtags=["#BikeNight", "#TempeBikes", "#GroupRide"],
        likes=67,
        url="https://twitter.com/tempe_bikers/status/bike1",
    ),
    ScrapedPost(
        id=str(uuid.uuid4()),
        platform="instagram",
        text="☕🏎️ The legendary Scottsdale Cars & Coffee is BACK! Supercars, classics, and everything in between. Best car show in the valley! #CarsAndCoffee #Scottsdale #CarShow",
        username="@scottsdale_cars",
        latitude=33.4520,
        longitude=-111.9180,
        hashtags=["#CarsAndCoffee", "#Scottsdale", "#CarShow", "#Supercars"],
        likes=524,
        url="https://instagram.com/p/carsandcoffee1",
    ),
    ScrapedPost(
        id=str(uuid.uuid4()),
        platform="twitter",
        text="🏍️ Thunder Run motorcycle meetup at Handlebar Jacks! Cruisers, sport bikes, and harleys all welcome. Group ride at 10pm, 40-mile canyon loop 🌕 #ThunderRun #BikerLife #Motorcycle",
        username="@thunder_run_az",
        latitude=33.4150,
        longitude=-111.8910,
        hashtags=["#ThunderRun", "#BikerLife", "#Motorcycle", "#GroupRide"],
        likes=156,
        url="https://twitter.com/thunder_run_az/status/moto1",
    ),
    # Non-party posts (should be filtered out)
    ScrapedPost(
        id=str(uuid.uuid4()),
        platform="twitter",
        text="Study group for midterm in the library 3rd floor @ 7pm. Bring notes!",
        username="@studious_student",
        latitude=33.4240,
        longitude=-111.9280,
        hashtags=["#StudyGroup", "#Midterm"],
        likes=12,
        url="https://twitter.com/studious_student/status/mock7",
    ),
    ScrapedPost(
        id=str(uuid.uuid4()),
        platform="twitter",
        text="Selling my old textbooks, DM me for prices! #ForSale #ASU",
        username="@textbook_seller",
        latitude=33.4245,
        longitude=-111.9275,
        hashtags=["#ForSale", "#ASU"],
        likes=5,
        url="https://twitter.com/textbook_seller/status/mock8",
    ),
]


def scrape_public_posts(
    center_lat: float = 33.4242,
    center_lng: float = -111.9281,
    radius_miles: float = 5.0,
) -> list[ScrapedPost]:
    """
    Simulates scraping public posts within a radius.
    In production: calls Twitter API, Instagram API, etc.
    """
    return MOCK_RAW_POSTS


def filter_party_posts(posts: list[ScrapedPost]) -> list[ScrapedPost]:
    """Runs the NLP filter to keep only party-related posts."""
    return [
        post for post in posts
        if is_party_post(post.text, post.hashtags)
    ]


def build_events_from_posts(posts: list[ScrapedPost]) -> list[dict]:
    """
    Converts filtered posts into event objects.
    In production, this would cluster nearby posts into single events.
    """
    events = []
    for i, post in enumerate(posts):
        score = calculate_party_score(post.text, post.hashtags)
        vibe = min(int(score * 5) + 1, 5)

        events.append({
            "id": f"evt-{i+1}",
            "title": extract_event_title(post.text),
            "location": f"Near ({post.latitude:.4f}, {post.longitude:.4f})",
            "latitude": post.latitude,
            "longitude": post.longitude,
            "post_count": random.randint(5, 50),
            "vibe_score": vibe,
            "trending": score > 0.6,
            "sources": [post.url],
            "first_seen": post.timestamp.isoformat(),
            "last_activity": datetime.now().isoformat(),
        })

    return events
