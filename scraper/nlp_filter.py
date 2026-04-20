"""
NLP Filter Module
=================
Filters scraped social media posts to identify party/event related content.
Uses keyword matching + simple heuristics. In production, replace with a
fine-tuned HuggingFace transformer model (distilBERT or similar).
"""

import re

# Keywords that strongly suggest a party or social event
PARTY_KEYWORDS = {
    "party", "kickback", "pregame", "darty", "function",
    "tailgate", "rager", "frat", "sorority", "greek",
    "block party", "house party", "rooftop", "club",
    "dj", "set", "live music", "concert", "rave",
    "bar crawl", "pub crawl", "happy hour", "drink special",
    "byob", "keg", "ratio", "door", "cover",
    "pullup", "pull up", "come thru", "come through",
    "tonight", "this weekend", "syllabus week",
    "bid day", "rush", "mixer",
    # Car & motorcycle events
    "car meet", "car show", "cars and coffee", "cars & coffee",
    "import night", "drift", "car cruise", "car club",
    "jdm", "stance", "supercar", "exotic", "muscle car",
    "motorcycle", "bike night", "bike meet", "thunder run",
    "group ride", "bike cruise", "biker", "harley",
    "sport bike", "cruiser", "motorbike",
}

# Keywords that indicate a post is NOT about a party
EXCLUDE_KEYWORDS = {
    "study group", "midterm", "final exam", "library",
    "office hours", "lab report", "homework",
    "rip", "memorial", "funeral", "vigil",
    "protest", "rally", "march",
    "for sale", "selling", "buy",
}

# Hashtag patterns
PARTY_HASHTAG_PATTERNS = [
    r"#\w*party\w*",
    r"#\w*frat\w*",
    r"#\w*darty\w*",
    r"#\w*kickback\w*",
    r"#syllabusweek",
    r"#\w*tailgate\w*",
    r"#\w*nightlife\w*",
    r"#\w*college\w*party",
    # Car & bike hashtags
    r"#\w*carmeet\w*",
    r"#\w*carshow\w*",
    r"#\w*carsandcoffee\w*",
    r"#\w*jdm\w*",
    r"#\w*import\w*",
    r"#\w*stance\w*",
    r"#\w*motorcycle\w*",
    r"#\w*bikenight\w*",
    r"#\w*groupride\w*",
    r"#\w*bikerlife\w*",
]


def calculate_party_score(text: str, hashtags: list[str] = []) -> float:
    """
    Returns a 0.0 - 1.0 score indicating how likely the post is about a party.
    Scores above 0.5 are considered party-related.
    """
    text_lower = text.lower()
    score = 0.0

    # Check exclude keywords first
    for keyword in EXCLUDE_KEYWORDS:
        if keyword in text_lower:
            return 0.0  # Immediately disqualify

    # Keyword matching
    keyword_hits = sum(1 for kw in PARTY_KEYWORDS if kw in text_lower)
    score += min(keyword_hits * 0.15, 0.6)  # Cap keyword contribution at 0.6

    # Hashtag matching
    all_tags = " ".join(hashtags).lower()
    for pattern in PARTY_HASHTAG_PATTERNS:
        if re.search(pattern, all_tags):
            score += 0.1

    # Emoji boosters (party-related emojis)
    party_emojis = ["🎉", "🍻", "🎶", "🔥", "💃", "🕺", "🥂", "🍺", "🎊", "🪩", "🏎️", "🏍️", "🚴", "🏁", "🚗"]
    emoji_hits = sum(1 for e in party_emojis if e in text)
    score += min(emoji_hits * 0.05, 0.2)

    # Time indicators boost
    time_patterns = [
        r"\b\d{1,2}\s*(pm|am)\b",
        r"\btonight\b",
        r"\bthis (friday|saturday|weekend)\b",
        r"\b(doors|starts?) at\b",
    ]
    for pattern in time_patterns:
        if re.search(pattern, text_lower):
            score += 0.1

    return min(score, 1.0)


def is_party_post(text: str, hashtags: list[str] = [], threshold: float = 0.4) -> bool:
    """Returns True if the post is likely about a party event."""
    return calculate_party_score(text, hashtags) >= threshold


def extract_event_title(text: str) -> str:
    """
    Attempts to extract a clean event title from post text.
    Falls back to truncating the post.
    """
    # Try to find a title-like pattern (text before a newline or common separator)
    lines = text.strip().split('\n')
    first_line = lines[0].strip()

    # Remove hashtags from the title
    title = re.sub(r'#\S+', '', first_line).strip()

    # Truncate if too long
    if len(title) > 60:
        title = title[:57] + "..."

    return title if title else "Untitled Event"
