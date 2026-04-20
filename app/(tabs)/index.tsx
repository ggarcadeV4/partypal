import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  RefreshControl,
  ActivityIndicator,
  TextInput,
  Switch,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { fetchNearbyEvents, ApiEvent } from '../../src/services/eventApi';
import { useEventStore, FeedFilter } from '../../src/store/eventStore';
import HotRightNow from '../../src/components/HotRightNow';
import TonightsTimeline from '../../src/components/TonightsTimeline';
import FriendsActivity from '../../src/components/FriendsActivity';
import WeatherWidget from '../../src/components/WeatherWidget';
import FloatingActionButton from '../../src/components/FloatingActionButton';

const FILTERS: { key: FeedFilter; label: string; emoji: string }[] = [
  { key: 'all', label: 'All', emoji: '🎉' },
  { key: 'trending', label: 'Trending', emoji: '🔥' },
  { key: 'nearest', label: 'Nearest', emoji: '📍' },
  { key: 'hottest', label: 'Hottest', emoji: '💯' },
  { key: 'campus', label: 'Campus', emoji: '🎓' },
  { key: 'bars', label: 'Bars', emoji: '🍻' },
];

function getCountdown(startsAt: string): { label: string; imminent: boolean } {
  const diff = new Date(startsAt).getTime() - Date.now();
  if (diff <= 0) return { label: 'Happening now!', imminent: true };
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return { label: `Starts in ${mins}m`, imminent: mins < 30 };
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return { label: `Starts in ${hrs}h ${rem}m`, imminent: false };
}

export default function ExploreFeedScreen() {
  const router = useRouter();
  const [events, setEvents] = useState<ApiEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('just now');
  const [searchQuery, setSearchQuery] = useState('');
  const [partyOnly, setPartyOnly] = useState(false);

  const { activeFilter, setFilter, saveEvent, unsaveEvent, isSaved } =
    useEventStore();

  const loadEvents = useCallback(async () => {
    const data = await fetchNearbyEvents();
    setEvents(data);
    setLastUpdated('just now');
  }, []);

  useEffect(() => {
    loadEvents().finally(() => setLoading(false));
  }, [loadEvents]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadEvents();
    setRefreshing(false);
  }, [loadEvents]);

  // Tags that indicate car/bike events
  const CAR_BIKE_TAGS = ['Cars', 'Car Meet', 'Car Show', 'Bikes', 'Motorcycles'];

  // Apply filter + search + party-only toggle
  const filteredEvents = useMemo(() => {
    let sorted = [...events];

    // Party Only toggle — exclude car/bike events
    if (partyOnly) {
      sorted = sorted.filter(
        (e) => !e.tags.some((t) => CAR_BIKE_TAGS.includes(t))
      );
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      sorted = sorted.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q)
      );
    }

    switch (activeFilter) {
      case 'trending':
        return sorted.filter((e) => e.trending);
      case 'nearest':
        return sorted.sort((a, b) => {
          const distA = parseFloat(a.distance) || 99;
          const distB = parseFloat(b.distance) || 99;
          return distA - distB;
        });
      case 'hottest':
        return sorted.sort((a, b) => b.vibeScore - a.vibeScore);
      case 'campus':
        return sorted.filter((e) => e.tags.some((t) => ['Campus', 'University', 'College', 'Greek Life', 'Sorority', 'Fraternity', 'Student Org', 'Tailgate', 'Alumni'].includes(t)));
      case 'bars':
        return sorted.filter((e) => e.tags.some((t) => ['Bar Scene', 'Karaoke', 'Nightclub', 'Pub', 'Brewery', 'Happy Hour', 'Cocktails', 'Live Music', 'Bar Crawl'].includes(t)));
      default:
        return sorted;
    }
  }, [events, activeFilter, searchQuery, partyOnly]);

  // Base filtered events for sub-components (respects partyOnly but not category filter)
  const baseFilteredEvents = useMemo(() => {
    if (!partyOnly) return events;
    return events.filter(
      (e) => !e.tags.some((t) => CAR_BIKE_TAGS.includes(t))
    );
  }, [events, partyOnly]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="light" />
        <ActivityIndicator size="large" color="#00d4ff" />
        <Text style={styles.loadingText}>Finding parties nearby...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#00d4ff"
            colors={['#00d4ff']}
          />
        }
      >
        {/* Header */}
        <Text style={styles.appName}>Party Pal</Text>
        <Text style={styles.title}>🎉 Live Nearby</Text>
        <Text style={styles.subtitle}>
          {filteredEvents.length} events within 5 miles • Updated {lastUpdated}
        </Text>

        {/* Search bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search events or locations..."
            placeholderTextColor="#555"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')} hitSlop={10}>
              <Text style={styles.searchClear}>✕</Text>
            </Pressable>
          )}
        </View>

        {/* Weather widget */}
        <WeatherWidget />

        {/* Filter chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
          style={styles.filterScroll}
        >
          {FILTERS.map((f) => (
            <Pressable
              key={f.key}
              style={[
                styles.filterChip,
                activeFilter === f.key && styles.filterChipActive,
              ]}
              onPress={() => setFilter(f.key)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  activeFilter === f.key && styles.filterChipTextActive,
                ]}
              >
                {f.emoji} {f.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Party Only Toggle */}
        <View style={styles.toggleRow}>
          <View style={styles.toggleInfo}>
            <Text style={styles.toggleLabel}>🎉 Party Only</Text>
            <Text style={styles.toggleDesc}>
              {partyOnly ? 'Showing parties only' : 'Showing all events'}
            </Text>
          </View>
          <Switch
            value={partyOnly}
            onValueChange={setPartyOnly}
            trackColor={{ false: '#1f1f33', true: '#00d4ff44' }}
            thumbColor={partyOnly ? '#00d4ff' : '#555'}
          />
        </View>

        {/* Hot Right Now banner */}
        <HotRightNow events={baseFilteredEvents} />

        {/* Event Cards */}
        {filteredEvents.map((event) => {
          const saved = isSaved(event.id);
          return (
            <Pressable
              key={event.id}
              style={({ pressed }) => [
                styles.eventCard,
                pressed && styles.eventCardPressed,
              ]}
              onPress={() => router.push(`/event?id=${event.id}`)}
            >
              <View style={styles.eventHeader}>
                <View style={styles.eventHeaderLeft}>
                  {event.trending && (
                    <View style={styles.trendingBadge}>
                      <Text style={styles.trendingText}>TRENDING</Text>
                    </View>
                  )}
                </View>
                <Pressable
                  style={styles.saveBtn}
                  onPress={(e) => {
                    e.stopPropagation();
                    saved ? unsaveEvent(event.id) : saveEvent(event);
                  }}
                  hitSlop={10}
                >
                  <Text style={styles.saveBtnText}>
                    {saved ? '★' : '☆'}
                  </Text>
                </Pressable>
              </View>

              <Text style={styles.eventTitle}>{event.title}</Text>
              <Text style={styles.eventLocation}>📍 {event.location}</Text>
              {event.tags && event.tags.length > 0 && (
                <View style={styles.tagRow}>
                  {event.tags.slice(0, 3).map((tag) => (
                    <View key={tag} style={styles.tagChip}>
                      <Text style={styles.tagChipText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              )}
              <View style={styles.eventMeta}>
                <Text style={styles.eventDistance}>{event.distance}</Text>
                <Text style={styles.eventDot}>•</Text>
                <Text style={styles.eventPosts}>{event.postCount} posts</Text>
                <Text style={styles.eventDot}>•</Text>
                <Text style={styles.eventTime}>{event.timeAgo}</Text>
              </View>
              <View style={styles.eventFooter}>
                <Text style={styles.vibeScore}>{event.vibe}</Text>
                {event.startsAt && (() => {
                  const cd = getCountdown(event.startsAt);
                  return (
                    <View style={[
                      styles.countdownBadge,
                      cd.imminent && styles.countdownBadgeImminent,
                    ]}>
                      <Text style={[
                        styles.countdownText,
                        cd.imminent && styles.countdownTextImminent,
                      ]}>
                        ⏰ {cd.label}
                      </Text>
                    </View>
                  );
                })()}
              </View>
              <Text style={styles.tapHint}>Tap for details →</Text>
            </Pressable>
          );
        })}

        {filteredEvents.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🤷</Text>
            <Text style={styles.emptyText}>
              {activeFilter === 'trending'
                ? 'Nothing trending right now'
                : 'No events nearby'}
            </Text>
            <Text style={styles.emptySubtext}>Pull down to refresh</Text>
          </View>
        )}

        {/* Tonight's Timeline */}
        <TonightsTimeline events={baseFilteredEvents} />

        {/* Friends Activity */}
        <FriendsActivity />
      </ScrollView>
      <FloatingActionButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0a0a0f',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#777',
    fontSize: 14,
    marginTop: 14,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  appName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#00d4ff',
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: 15,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#777',
    marginBottom: 16,
  },
  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141f',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#fff',
    padding: 0,
  },
  searchClear: {
    color: '#555',
    fontSize: 16,
    paddingLeft: 10,
  },
  // Filters
  filterScroll: {
    marginBottom: 20,
    marginHorizontal: -20,
  },
  filterRow: {
    paddingHorizontal: 20,
    gap: 10,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#14141f',
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  filterChipActive: {
    backgroundColor: '#00d4ff22',
    borderColor: '#00d4ff',
  },
  filterChipText: {
    color: '#888',
    fontSize: 13,
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: '#00d4ff',
  },
  // Event cards
  eventCard: {
    backgroundColor: '#14141f',
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  eventCardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  eventHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  saveBtn: {
    padding: 4,
  },
  saveBtnText: {
    fontSize: 22,
    color: '#ffd700',
  },
  trendingBadge: {
    backgroundColor: '#ff4d6a',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 6,
  },
  trendingText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 6,
  },
  eventLocation: {
    fontSize: 13,
    color: '#aaa',
    marginBottom: 6,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 8,
  },
  tagChip: {
    backgroundColor: '#00d4ff18',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: '#00d4ff33',
  },
  tagChipText: {
    color: '#00d4ff',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  eventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  eventDistance: {
    fontSize: 13,
    color: '#00d4ff',
    fontWeight: '600',
  },
  eventDot: {
    color: '#444',
    marginHorizontal: 6,
  },
  eventPosts: {
    fontSize: 13,
    color: '#bbb',
  },
  eventTime: {
    fontSize: 13,
    color: '#888',
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  vibeScore: {
    fontSize: 16,
    marginTop: 2,
  },
  tapHint: {
    fontSize: 12,
    color: '#555',
    marginTop: 4,
  },
  // Countdown
  countdownBadge: {
    backgroundColor: '#14141f',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  countdownBadgeImminent: {
    backgroundColor: '#00ff8818',
    borderColor: '#00ff8866',
  },
  countdownText: {
    color: '#888',
    fontSize: 11,
    fontWeight: '600',
  },
  countdownTextImminent: {
    color: '#00ff88',
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 14,
  },
  emptyText: {
    color: '#888',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
  },
  emptySubtext: {
    color: '#555',
    fontSize: 14,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#14141f',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  toggleInfo: {
    flex: 1,
  },
  toggleLabel: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  toggleDesc: {
    color: '#666',
    fontSize: 11,
    marginTop: 2,
  },
});
