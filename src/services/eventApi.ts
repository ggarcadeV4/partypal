/**
 * Event API Service
 * =================
 * Abstraction layer for fetching party events.
 * Currently serves enriched mock data. When the Python scraper is running,
 * flip USE_SCRAPER_API to true and it will fetch from the FastAPI backend.
 */

// ⚡ Set to true when the Python scraper is running on localhost:8000
const USE_SCRAPER_API = false;
const SCRAPER_BASE_URL = 'http://localhost:8000';

export interface ApiEvent {
  id: string;
  title: string;
  location: string;
  latitude: number;
  longitude: number;
  distance: string;
  postCount: number;
  timeAgo: string;
  vibe: string;
  vibeScore: number;
  trending: boolean;
  sources: string[];
  description: string;
  platform: string;
  attendeeEstimate: number;
  startsAt: string; // ISO date string
  tags: string[];
}

// Generate dynamic start times relative to now
function hoursFromNow(h: number): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() + h * 60);
  return d.toISOString();
}

// Enriched mock events with additional fields for the detail screen
const MOCK_API_EVENTS: ApiEvent[] = [
  {
    id: 'evt-1',
    title: 'Delta Sigma Pi – Syllabus Week Kickoff',
    location: 'Greek Row, Block C',
    latitude: 33.4195,
    longitude: -111.9340,
    distance: '0.2 mi',
    postCount: 18,
    timeAgo: '12 min ago',
    vibe: '🔥🔥🔥',
    vibeScore: 3,
    trending: true,
    sources: ['https://twitter.com/partyking_asu/status/mock1'],
    description: '🎉 Syllabus week kickoff at the DSP house tonight!! Doors at 10pm, ratio only. The frat is going all out with a DJ on the back patio and drink specials. Expect a packed house.',
    platform: 'twitter',
    attendeeEstimate: 120,
    startsAt: hoursFromNow(1.5),
    tags: ['Greek Life', 'DJ', 'Campus'],
  },
  {
    id: 'evt-2',
    title: 'State Street Block Party',
    location: 'State St & University Ave',
    latitude: 33.4255,
    longitude: -111.9400,
    distance: '0.8 mi',
    postCount: 43,
    timeAgo: '5 min ago',
    vibe: '🔥🔥🔥🔥🔥',
    vibeScore: 5,
    trending: true,
    sources: ['https://instagram.com/p/mock2', 'https://twitter.com/tempe_nightlife/status/mock2b'],
    description: 'State Street is ALIVE tonight 🔥🔥 Multiple houses have their doors open, DJs on every block. The whole street is one big party. Bring your crew.',
    platform: 'instagram',
    attendeeEstimate: 350,
    startsAt: hoursFromNow(0.5),
    tags: ['Block Party', 'Outdoor', 'Campus'],
  },
  {
    id: 'evt-3',
    title: 'Chill Night @ The Lighthouse',
    location: 'The Lighthouse Bar & Grill',
    latitude: 33.4310,
    longitude: -111.9220,
    distance: '1.2 mi',
    postCount: 7,
    timeAgo: '28 min ago',
    vibe: '🔥',
    vibeScore: 1,
    trending: false,
    sources: ['https://twitter.com/lighthouse_tempe/status/mock3'],
    description: 'Chill vibes at The Lighthouse tonight, come thru if you want a lowkey night 🍻 Great craft beer selection and acoustic live music on the patio.',
    platform: 'twitter',
    attendeeEstimate: 40,
    startsAt: hoursFromNow(3),
    tags: ['Bar Scene', 'Live Music'],
  },
  {
    id: 'evt-4',
    title: 'DJ Set – Rooftop Vibes',
    location: 'Downtown Loft, 5th Floor',
    latitude: 33.4480,
    longitude: -111.9265,
    distance: '0.5 mi',
    postCount: 31,
    timeAgo: '8 min ago',
    vibe: '🔥🔥🔥🔥',
    vibeScore: 4,
    trending: true,
    sources: ['https://instagram.com/p/mock4'],
    description: 'DJ @spinmaster on the rooftop tonight 🎶💃 Downtown loft, 5th floor. Starts at 11pm. FREE before midnight! Incredible views of the city skyline.',
    platform: 'instagram',
    attendeeEstimate: 180,
    startsAt: hoursFromNow(2),
    tags: ['Rooftop', 'DJ', 'Music'],
  },
  {
    id: 'evt-5',
    title: 'Kappa Alpha Theta – Bid Day Bash',
    location: 'Sorority Row, East Wing',
    latitude: 33.4205,
    longitude: -111.9310,
    distance: '0.3 mi',
    postCount: 22,
    timeAgo: '18 min ago',
    vibe: '🔥🔥🔥',
    vibeScore: 3,
    trending: true,
    sources: ['https://twitter.com/kat_asu/status/mock5'],
    description: 'KAT BID DAY BASH 🎊🎀 The biggest sorority event of the semester. Themed decorations, photo booths, and catered food. Open to friends of members.',
    platform: 'twitter',
    attendeeEstimate: 150,
    startsAt: hoursFromNow(1),
    tags: ['Sorority', 'Greek Life', 'Campus'],
  },
  {
    id: 'evt-6',
    title: 'Late Night Karaoke @ Mill Ave',
    location: 'Mill Avenue District',
    latitude: 33.4260,
    longitude: -111.9395,
    distance: '0.9 mi',
    postCount: 12,
    timeAgo: '35 min ago',
    vibe: '🔥🔥',
    vibeScore: 2,
    trending: false,
    sources: ['https://instagram.com/p/mock6'],
    description: 'Late night karaoke on Mill Ave! 🎤🍺 $2 wells until midnight. Sign up early because the queue fills up fast. Great bar food and a fun crowd.',
    platform: 'instagram',
    attendeeEstimate: 65,
    startsAt: hoursFromNow(4),
    tags: ['Bar Scene', 'Karaoke'],
  },
  {
    id: 'evt-7',
    title: 'Midnight Car Meet – Import Night',
    location: 'Pavilions Parking Lot, Scottsdale Rd',
    latitude: 33.4370,
    longitude: -111.9270,
    distance: '1.5 mi',
    postCount: 27,
    timeAgo: '10 min ago',
    vibe: '🔥🔥🔥🔥',
    vibeScore: 4,
    trending: true,
    sources: ['https://instagram.com/p/carmeet1'],
    description: '🏎️ Import Night at the Pavilions! JDM, euro, and exotic builds welcome. Clean builds only – no burnouts. Free entry, food trucks on site. Bring your ride or just spectate!',
    platform: 'instagram',
    attendeeEstimate: 200,
    startsAt: hoursFromNow(2.5),
    tags: ['Car Meet', 'Cars'],
  },
  {
    id: 'evt-8',
    title: 'Bike Night – Downtown Cruise',
    location: 'Tempe Town Lake Trailhead',
    latitude: 33.4315,
    longitude: -111.9420,
    distance: '1.0 mi',
    postCount: 14,
    timeAgo: '20 min ago',
    vibe: '🔥🔥🔥',
    vibeScore: 3,
    trending: false,
    sources: ['https://twitter.com/tempe_bikers/status/bike1'],
    description: '🚴 Friday night bike cruise! Meet at Tempe Town Lake trailhead at 9pm. 15-mile loop through downtown, ending at Four Peaks Brewery 🍺. All skill levels welcome. Bring lights!',
    platform: 'twitter',
    attendeeEstimate: 75,
    startsAt: hoursFromNow(1.5),
    tags: ['Bikes', 'Outdoor'],
  },
  {
    id: 'evt-9',
    title: 'Cars & Coffee – Scottsdale Edition',
    location: 'Scottsdale Pavillions, AZ',
    latitude: 33.4520,
    longitude: -111.9180,
    distance: '2.3 mi',
    postCount: 38,
    timeAgo: '2 min ago',
    vibe: '🔥🔥🔥🔥🔥',
    vibeScore: 5,
    trending: true,
    sources: ['https://instagram.com/p/carsandcoffee1'],
    description: '☕🏎️ The legendary Scottsdale Cars & Coffee is BACK! Supercars, classics, and everything in between. Free to attend, open to all. Best car show in the valley, period.',
    platform: 'instagram',
    attendeeEstimate: 500,
    startsAt: hoursFromNow(0),
    tags: ['Cars', 'Car Show'],
  },
  {
    id: 'evt-10',
    title: 'Motorcycle Meetup – Thunder Run',
    location: 'Handlebar Jacks, Mesa',
    latitude: 33.4150,
    longitude: -111.8910,
    distance: '3.1 mi',
    postCount: 16,
    timeAgo: '15 min ago',
    vibe: '🔥🔥🔥',
    vibeScore: 3,
    trending: false,
    sources: ['https://twitter.com/thunder_run_az/status/moto1'],
    description: '🏍️ Thunder Run motorcycle meetup at Handlebar Jacks! Cruisers, sport bikes, and harleys all welcome. Group ride at 10pm, 40-mile canyon loop. Full moon ride! 🌕',
    platform: 'twitter',
    attendeeEstimate: 60,
    startsAt: hoursFromNow(3),
    tags: ['Motorcycles', 'Bikes'],
  },
  {
    id: 'evt-11',
    title: 'ASU Quad Fest – Spring Kickoff',
    location: 'Hayden Lawn, ASU Tempe Campus',
    latitude: 33.4185,
    longitude: -111.9345,
    distance: '0.4 mi',
    postCount: 55,
    timeAgo: '3 min ago',
    vibe: '🔥🔥🔥🔥🔥',
    vibeScore: 5,
    trending: true,
    sources: ['https://instagram.com/p/asuspringfest'],
    description: '🎓🎶 ASU Spring Kickoff on Hayden Lawn! Live bands, food trucks, student org booths, and a giant inflatable obstacle course. Free for all ASU students with ID. Biggest campus event of the semester!',
    platform: 'instagram',
    attendeeEstimate: 800,
    startsAt: hoursFromNow(1),
    tags: ['Campus', 'University', 'Student Org', 'Outdoor'],
  },
  {
    id: 'evt-12',
    title: 'Open Mic Night – MCC Student Union',
    location: 'Mesa Community College, Student Union',
    latitude: 33.4080,
    longitude: -111.8680,
    distance: '4.2 mi',
    postCount: 9,
    timeAgo: '22 min ago',
    vibe: '🔥🔥',
    vibeScore: 2,
    trending: false,
    sources: ['https://twitter.com/mcc_events/status/openmic1'],
    description: '🎤 MCC Open Mic Night! Poetry, comedy, music – whatever your talent is, bring it to the stage. Free pizza & drinks for performers. All students from any school welcome!',
    platform: 'twitter',
    attendeeEstimate: 45,
    startsAt: hoursFromNow(2.5),
    tags: ['Campus', 'College', 'Live Music'],
  },
  {
    id: 'evt-13',
    title: 'GCU Tailgate – Homecoming Weekend',
    location: 'GCU Stadium Lot, 33rd Ave',
    latitude: 33.5060,
    longitude: -112.1230,
    distance: '4.8 mi',
    postCount: 34,
    timeAgo: '7 min ago',
    vibe: '🔥🔥🔥🔥',
    vibeScore: 4,
    trending: true,
    sources: ['https://instagram.com/p/gcutailgate'],
    description: '🏈🎉 GCU Homecoming Tailgate! BBQ, yard games, live DJ, and face painting. Lot opens at 3pm, game starts at 6pm. Bring your Lopes gear – purple out! Open to all GCU students & alumni.',
    platform: 'instagram',
    attendeeEstimate: 400,
    startsAt: hoursFromNow(0.5),
    tags: ['Campus', 'University', 'Tailgate', 'Alumni'],
  },
  {
    id: 'evt-14',
    title: 'Whiskey Wednesday – Craft Cocktail Night',
    location: 'The Handlebar, Tempe',
    latitude: 33.4275,
    longitude: -111.9380,
    distance: '0.7 mi',
    postCount: 19,
    timeAgo: '11 min ago',
    vibe: '🔥🔥🔥',
    vibeScore: 3,
    trending: false,
    sources: ['https://instagram.com/p/handlebar_whiskey'],
    description: '🥃 Half-off craft cocktails and whiskey flights every Wednesday! Live jazz trio starting at 9pm. Chill speakeasy vibes, great date night spot.',
    platform: 'instagram',
    attendeeEstimate: 55,
    startsAt: hoursFromNow(1.5),
    tags: ['Bar Scene', 'Cocktails', 'Live Music'],
  },
  {
    id: 'evt-15',
    title: 'Mill Ave Bar Crawl – Neon Night',
    location: 'Mill Avenue District',
    latitude: 33.4258,
    longitude: -111.9392,
    distance: '0.9 mi',
    postCount: 41,
    timeAgo: '4 min ago',
    vibe: '🔥🔥🔥🔥',
    vibeScore: 4,
    trending: true,
    sources: ['https://instagram.com/p/millcrawl_neon'],
    description: '🌈🍺 Neon-themed bar crawl down Mill Ave! 5 bars, $3 drink specials at each stop. Wear something neon and get a free shot at the first bar. Wristbands $10 at the door.',
    platform: 'instagram',
    attendeeEstimate: 200,
    startsAt: hoursFromNow(2),
    tags: ['Bar Crawl', 'Bar Scene', 'Nightclub'],
  },
];

/**
 * Fetch all nearby events.
 * When the scraper is running, this calls the real API.
 * Otherwise, returns enriched mock data.
 */
export async function fetchNearbyEvents(
  lat: number = 33.4242,
  lng: number = -111.9281,
  radius: number = 5.0,
): Promise<ApiEvent[]> {
  if (USE_SCRAPER_API) {
    try {
      const res = await fetch(
        `${SCRAPER_BASE_URL}/events/nearby?lat=${lat}&lng=${lng}&radius=${radius}`
      );
      const data = await res.json();
      // Map scraper API response to our ApiEvent shape
      return data.events.map((e: any) => ({
        id: e.id,
        title: e.title,
        location: e.location,
        latitude: e.latitude,
        longitude: e.longitude,
        distance: e.distance_miles ? `${e.distance_miles} mi` : '? mi',
        postCount: e.post_count || 0,
        timeAgo: 'just now',
        vibe: '🔥'.repeat(e.vibe_score || 1),
        vibeScore: e.vibe_score || 1,
        trending: e.trending || false,
        sources: e.sources || [],
        description: e.title, // scraper doesn't have descriptions yet
        platform: 'mixed',
        attendeeEstimate: (e.post_count || 1) * 5,
      }));
    } catch (err) {
      console.warn('Scraper API unavailable, falling back to mock data:', err);
      return MOCK_API_EVENTS;
    }
  }

  // Simulate network delay for realism
  await new Promise((r) => setTimeout(r, 400));
  return MOCK_API_EVENTS;
}

/**
 * Fetch a single event by ID.
 */
export async function fetchEventById(id: string): Promise<ApiEvent | null> {
  const events = await fetchNearbyEvents();
  return events.find((e) => e.id === id) || null;
}
