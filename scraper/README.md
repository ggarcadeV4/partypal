# Party Pal – Scraper Microservice

A Python FastAPI backend that simulates ingesting public social media posts, filtering them with NLP, and serving curated party events via REST endpoints.

## Quick Start

```bash
cd scraper
pip install -r requirements.txt
uvicorn main:app --reload
```

The API will be available at **http://localhost:8000**.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/` | Health check & event count |
| `GET` | `/events` | All cached party events |
| `GET` | `/events/nearby?lat=33.42&lng=-111.93&radius=5` | Events within radius |
| `POST` | `/scrape` | Trigger a manual scrape cycle |

## Architecture

```
scraper/
├── main.py          # FastAPI app + endpoints + Haversine geo queries
├── scraper.py       # Mock data ingestion (replace with real API calls)
├── nlp_filter.py    # Keyword + heuristic NLP scoring
├── models.py        # Pydantic data models
├── requirements.txt # Python dependencies
└── README.md        # This file
```

## NLP Scoring

Posts are scored 0.0–1.0 based on:
- **Keyword hits**: "party", "kickback", "tailgate", etc.
- **Hashtag patterns**: `#*party*`, `#syllabusweek`, etc.
- **Emoji boosters**: 🎉🍻🔥💃 etc.
- **Time indicators**: "tonight", "starts at 10pm", etc.
- **Exclusion filter**: "study group", "midterm", "for sale" → score = 0

Posts scoring ≥ 0.4 pass the filter.

## Production Upgrades

1. Replace mock data in `scraper.py` with real API calls (Twitter v2, Instagram Graph)
2. Replace keyword NLP with a fine-tuned distilBERT model
3. Add Redis for caching and geospatial queries (`GEORADIUS`)
4. Deploy on AWS Fargate or Google Cloud Run
5. Add scheduled scrape jobs with Celery or APScheduler
