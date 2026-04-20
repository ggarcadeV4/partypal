// Shared mock event data used by both the Explore Feed and Map screens.
// In production, this would come from the Python scraper API.

export interface PartyEvent {
  id: string;
  title: string;
  location: string;
  latitude: number;
  longitude: number;
  distance: string;
  postCount: number;
  timeAgo: string;
  vibe: string;
  trending: boolean;
}

// Coordinates centered around ASU Tempe campus (33.4242, -111.9281)
export const MOCK_EVENTS: PartyEvent[] = [
  {
    id: '1',
    title: 'Delta Sigma Pi – Syllabus Week Kickoff',
    location: 'Greek Row, Block C',
    latitude: 33.4195,
    longitude: -111.9340,
    distance: '0.2 mi',
    postCount: 18,
    timeAgo: '12 min ago',
    vibe: '🔥🔥🔥',
    trending: true,
  },
  {
    id: '2',
    title: 'State Street Block Party',
    location: 'State St & University Ave',
    latitude: 33.4255,
    longitude: -111.9400,
    distance: '0.8 mi',
    postCount: 43,
    timeAgo: '5 min ago',
    vibe: '🔥🔥🔥🔥🔥',
    trending: true,
  },
  {
    id: '3',
    title: 'Chill Night @ The Lighthouse',
    location: 'The Lighthouse Bar & Grill',
    latitude: 33.4310,
    longitude: -111.9220,
    distance: '1.2 mi',
    postCount: 7,
    timeAgo: '28 min ago',
    vibe: '🔥',
    trending: false,
  },
  {
    id: '4',
    title: 'DJ Set – Rooftop Vibes',
    location: 'Downtown Loft, 5th Floor',
    latitude: 33.4480,
    longitude: -111.9265,
    distance: '0.5 mi',
    postCount: 31,
    timeAgo: '8 min ago',
    vibe: '🔥🔥🔥🔥',
    trending: true,
  },
  {
    id: '5',
    title: 'Kappa Alpha Theta – Bid Day Bash',
    location: 'Sorority Row, East Wing',
    latitude: 33.4205,
    longitude: -111.9310,
    distance: '0.3 mi',
    postCount: 22,
    timeAgo: '18 min ago',
    vibe: '🔥🔥🔥',
    trending: true,
  },
  {
    id: '6',
    title: 'Late Night Karaoke @ Mill Ave',
    location: 'Mill Avenue District',
    latitude: 33.4260,
    longitude: -111.9395,
    distance: '0.9 mi',
    postCount: 12,
    timeAgo: '35 min ago',
    vibe: '🔥🔥',
    trending: false,
  },
];

// Default map center (ASU Tempe campus)
export const DEFAULT_REGION = {
  latitude: 33.4242,
  longitude: -111.9281,
  latitudeDelta: 0.03,
  longitudeDelta: 0.03,
};
