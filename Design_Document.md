# Party Pal: App Design & Architecture Specification

## 1. Core Concept & Value Proposition
**Party Pal** is a hyper-localized social discovery app designed for college students. It aggregates public social media posts (from Instagram, Twitter/X, Snapchat public stories, etc.) regarding nearby parties, events, and campus nightlife. The algorithm dynamically clusters and filters these posts in an interactive explore feed, letting users find the best live events in real-time.

---

## 2. Architecture & Tech Stack

### Frontend (Mobile App)
* **Framework:** React Native (Expo). This ensures rapid iteration across both iOS and Android while maintaining an almost-native feel. 
* **State Management:** Zustand (lightweight, highly performant).
* **Maps & Geolocation:** Mapbox for custom map visualizations, or react-native-maps. 
* **Animations:** Reanimated 3 for smooth, scrollable feed interactions that mirror TikTok/Instagram Reels.

### Backend (API & App Logic)
* **API Layer:** Node.js with NestJS or Express (TypeScript). This provides a scalable, heavily structured environment.
* **Database:** 
  - **Primary (Users/Auth/Preferences):** PostgreSQL. Allows structured relationships (Friends, Saved Events).
  - **Geospatial & Caching (The Feed):** Redis (with Redisearch & RedisJSON). Redis allows lightning-fast geospatial queries (`GEORADIUS`) to serve the explore feed in sub-milliseconds.
* **Authentication:** Supabase Auth (handles OAuth like Apple/Google login, Magic Links, and JWT auth out-of-the-box securely).

### Data Ingestion & Algorithm Layer (The Scraper)
* **Framework:** Python microservice running on AWS Fargate or Google Cloud Run.
* **Data Sources:** 
  - Official APIs where available (Twitter API v2 Academic/Basic, Instagram Basic Display API).
  - Public web scraping of hashtags (e.g., `#ASUParty`, `#PennStateSyllabusWeek`) using Apify or custom Puppeteer/Playwright scripts.
* **NLP & Filtering Model:** HuggingFace Transformers (a lightweight distilled BERT model). It analyzes post captions/text to extract context: Is this a party? Is it happening *right now*? Is it at a frat or a local club?

---

## 3. The Algorithm Logic
1. **Ingestion & Geofencing:** The Python pipeline continuously monitors designated campus coordinates (e.g., a 5-mile radius around major universities).
2. **Filtering:** NLP models filter out irrelevant noise, keeping only posts mentioning keywords like "party," "address," "link in bio," "door," "ratio," etc.
3. **Clustering:** Posts occurring near each other in a short timeframe are clustered into a "Live Event" object.
4. **Ranking:** The explore feed ranks events based on:
   - **Recency:** Posts from 10 minutes ago rank higher than 3 hours ago.
   - **Density:** Multiple posts from different users in the same 50-foot radius suggest a big/active party.
   - **Engagement Ratio:** Velocity of likes/retweets on the source platform.

---

## 4. Privacy, Security, & Compliance
As an app dealing with college students and locations, this requires military-grade privacy standards.

### Data Security & Access Controls
* **Data Minimization:** Only collect what is absolutely necessary. Ask for coarse location (approximate) when browsing, precise location only when verifying attendance.
* **Encryption:** 
  - **In Transit:** TLS 1.3 for all client-to-server traffic.
  - **At Rest:** AES-256-GCM encryption for the PostgreSQL database (RDS offers this natively).
* **Anonymizing Location:** Do not store a user's exact latitude/longitude in the database historically. Instead, assign them to a temporary Geohash cell that degrades over time.

### Compliance Strategies
* **Platform Terms of Service:** Do not bypass authentication to scrape private user data. ONLY ingest public posts and public hashtags. For platforms like Instagram, encourage users to link their public accounts (Oauth) or strictly use Public Graph APIs.
* **DMCA / Copyright:** Party Pal acts as an aggregator (like Google Search). Provide absolute source attribution (linking back to the original IG/Twitter post) and supply an automated takedown portal for users who want their content removed from the Party Pal feed.
* **Safety & Moderation:** Provide an instant "Report Event" button that immediately hides events flagged for underage activities, danger, or violence once a threshold is met.

---

## 5. Growth Plan & Go-To-Market Strategy
Because social networks suffer from the "Cold Start Problem," a localized launch is critical.

### Phase 1: The Hyper-Local Alpha (Single Campus)
* **Select ONE Massive Party School:** (e.g., Arizona State University, Florida State, or Penn State). Do not launch nationwide. 
* **Campus Influencers:** Pay prominent members of Greek life and local campus meme pages to talk about the app.
* **Ambassador Program:** Hire highly-connected underclassmen to throw "Party Pal Sponsored" tailgates/house parties where entry requires downloading the app.

### Phase 2: The FOMO Engine
* **Waitlist & Exclusive Access:** Require a valid `.edu` email to register, proving the user is actually a student (keeps creeps out and builds exclusivity). 
* **Invite-Only System:** Give early adopters 3 invite codes each.

### Phase 3: Student Organizations & Bar Partnerships
* Partner with local campus bars. Provide them with a "Business Portal" on Party Pal where they can officially post drink specials and queue times directly to the Party Pal feed.
* Sponsor intramural sports and student org events, embedding Party Pal as the default way to "find what's going on tonight."
