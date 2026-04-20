import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import CapacityRing from '../src/components/CapacityRing';
import CrowdPulse from '../src/components/CrowdPulse';
import DressCode from '../src/components/DressCode';
import EventComments from '../src/components/EventComments';
import EventTips from '../src/components/EventTips';
import ShareSheet from '../src/components/ShareSheet';
import VibeCheck from '../src/components/VibeCheck';
import WhosGoing from '../src/components/WhosGoing';
import PartyPlaylist from '../src/components/PartyPlaylist';
import BuddyCheckIn from '../src/components/BuddyCheckIn';
import PopularityGraph from '../src/components/PopularityGraph';
import NoiseLevel from '../src/components/NoiseLevel';
import SimilarEvents from '../src/components/SimilarEvents';
import GetDirections from '../src/components/GetDirections';
import ParkingInfo from '../src/components/ParkingInfo';
import CostEstimate from '../src/components/CostEstimate';
import { ApiEvent, fetchEventById } from '../src/services/eventApi';
import { useEventStore } from '../src/store/eventStore';

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [event, setEvent] = useState<ApiEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [shareVisible, setShareVisible] = useState(false);
  const { saveEvent, unsaveEvent, isSaved, setAttendance, getAttendance } = useEventStore();

  useEffect(() => {
    if (id) {
      fetchEventById(id).then((e) => {
        setEvent(e);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="light" />
        <ActivityIndicator size="large" color="#00d4ff" />
      </View>
    );
  }

  if (!event) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="light" />
        <Text style={styles.errorText}>Event not found</Text>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>← Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const vibeEmojis = '🔥'.repeat(event.vibeScore);
  const vibeEmpty = '🔥'.repeat(5 - event.vibeScore);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar */}
        <View style={styles.topBar}>
          <Pressable
            style={styles.backBtn}
            onPress={() => router.back()}
          >
            <Text style={styles.backBtnText}>← Back</Text>
          </Pressable>
          <View style={styles.topBarRight}>
            <Pressable
              style={styles.shareDetailBtn}
              onPress={() => setShareVisible(true)}
            >
              <Text style={styles.shareDetailBtnText}>📤 Share</Text>
            </Pressable>
            <Pressable
              style={[
                styles.saveDetailBtn,
                isSaved(event.id) && styles.saveDetailBtnActive,
              ]}
              onPress={() =>
                isSaved(event.id)
                  ? unsaveEvent(event.id)
                  : saveEvent(event)
              }
            >
              <Text style={styles.saveDetailBtnText}>
                {isSaved(event.id) ? '★ Saved' : '☆ Save'}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Hero section */}
        <View style={styles.heroSection}>
          {event.trending && (
            <View style={styles.trendingBadge}>
              <Text style={styles.trendingText}>🔥 TRENDING NOW</Text>
            </View>
          )}
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.location}>📍 {event.location}</Text>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{event.postCount}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>~{event.attendeeEstimate}</Text>
            <Text style={styles.statLabel}>People</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{event.distance}</Text>
            <Text style={styles.statLabel}>Away</Text>
          </View>
        </View>

        {/* Get Directions */}
        <GetDirections location={event.location} lat={event.latitude} lng={event.longitude} />

        {/* Crowd Pulse */}
        <CrowdPulse vibeScore={event.vibeScore} attendeeEstimate={event.attendeeEstimate} />

        {/* Vibe meter */}
        <View style={styles.vibeCard}>
          <Text style={styles.sectionTitle}>Vibe Meter</Text>
          <Text style={styles.vibeEmojis}>
            {vibeEmojis}
            <Text style={styles.vibeEmpty}>{vibeEmpty}</Text>
          </Text>
          <Text style={styles.vibeLabel}>
            {event.vibeScore >= 4
              ? '🎉 This place is going OFF'
              : event.vibeScore >= 2
                ? '🎵 Good energy, worth checking out'
                : '☕ Chill vibes, low-key hangout'}
          </Text>
        </View>

        {/* Capacity Ring */}
        <CapacityRing
          current={event.attendeeEstimate}
          max={Math.round(event.attendeeEstimate * 1.4)}
        />

        {/* Who's Going */}
        <WhosGoing eventId={event.id} estimate={event.attendeeEstimate} />

        {/* Description */}
        <View style={styles.descriptionCard}>
          <Text style={styles.sectionTitle}>What's Happening</Text>
          <Text style={styles.description}>{event.description}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaTag}>
              {event.platform === 'twitter' ? '𝕏' : '📸'}{' '}
              {event.platform.charAt(0).toUpperCase() + event.platform.slice(1)}
            </Text>
            <Text style={styles.metaTag}>🕐 {event.timeAgo}</Text>
          </View>
        </View>

        {/* Source links */}
        {event.sources.length > 0 && (
          <View style={styles.sourcesCard}>
            <Text style={styles.sectionTitle}>Source Posts</Text>
            {event.sources.map((url, i) => (
              <Pressable
                key={i}
                style={styles.sourceLink}
                onPress={() => Linking.openURL(url)}
              >
                <Text style={styles.sourceLinkText}>
                  🔗 {url.includes('twitter') ? 'View on X/Twitter' : 'View on Instagram'}
                </Text>
              </Pressable>
            ))}
            <Text style={styles.attributionNote}>
              All content links to the original public post
            </Text>
          </View>
        )}

        {/* Vibe Check interactive rating */}
        <VibeCheck eventId={event.id} initialScore={event.vibeScore} />

        {/* Dress Code */}
        <DressCode vibe={event.vibe} tags={event.tags} />

        {/* Noise Level */}
        <NoiseLevel vibeScore={event.vibeScore} tags={event.tags} />

        {/* Parking & Transport */}
        <ParkingInfo tags={event.tags} location={event.location} />

        {/* Pro Tips */}
        <EventTips tags={event.tags} vibe={event.vibe} />

        {/* Cost Estimate */}
        <CostEstimate tags={event.tags} vibeScore={event.vibeScore} distance={event.distance} />

        {/* Crowd Pulse */}
        <CrowdPulse vibeScore={event.vibeScore} attendeeEstimate={event.attendeeEstimate} />

        {/* Party Playlist */}
        <PartyPlaylist tags={event.tags} vibeScore={event.vibeScore} />

        {/* Popularity Graph */}
        <PopularityGraph vibeScore={event.vibeScore} attendeeEstimate={event.attendeeEstimate} />

        {/* Buddy Check-In */}
        <BuddyCheckIn eventId={event.id} eventTitle={event.title} />

        {/* Live Chat */}
        <EventComments eventId={event.id} />

        {/* RSVP Section */}
        <View style={styles.rsvpSection}>
          <Text style={styles.rsvpTitle}>Are you going?</Text>
          <View style={styles.rsvpRow}>
            <Pressable
              style={[
                styles.rsvpBtn,
                getAttendance(event.id) === 'going' && styles.rsvpBtnGoingActive,
              ]}
              onPress={() =>
                setAttendance(
                  event.id,
                  getAttendance(event.id) === 'going' ? null : 'going'
                )
              }
            >
              <Text style={styles.rsvpBtnEmoji}>🎉</Text>
              <Text
                style={[
                  styles.rsvpBtnText,
                  getAttendance(event.id) === 'going' && styles.rsvpBtnTextActive,
                ]}
              >
                {getAttendance(event.id) === 'going' ? "I'm Going!" : "I'm Going"}
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.rsvpBtn,
                getAttendance(event.id) === 'interested' && styles.rsvpBtnInterestedActive,
              ]}
              onPress={() =>
                setAttendance(
                  event.id,
                  getAttendance(event.id) === 'interested' ? null : 'interested'
                )
              }
            >
              <Text style={styles.rsvpBtnEmoji}>👀</Text>
              <Text
                style={[
                  styles.rsvpBtnText,
                  getAttendance(event.id) === 'interested' && styles.rsvpBtnTextInterested,
                ]}
              >
                Interested
              </Text>
            </Pressable>
          </View>
          {getAttendance(event.id) && (
            <Text style={styles.rsvpConfirm}>
              {getAttendance(event.id) === 'going'
                ? '✅ You\'re on the list! Have fun tonight.'
                : '👀 We\'ll keep you updated on this event.'}
            </Text>
          )}
        </View>

        {/* Add to Calendar */}
        <Pressable
          style={styles.calendarBtn}
          onPress={() => {
            // In prod: use expo-calendar or deep link
            if (event.startsAt) {
              const d = new Date(event.startsAt);
              const title = encodeURIComponent(event.title);
              const loc = encodeURIComponent(event.location);
              const start = d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
              const end = new Date(d.getTime() + 3 * 60 * 60 * 1000)
                .toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
              const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&location=${loc}&dates=${start}/${end}`;
              import('react-native').then(({ Linking }) => Linking.openURL(url));
            }
          }}
        >
          <Text style={styles.calendarBtnText}>📅 Add to Calendar</Text>
        </Pressable>

        {/* Similar Events */}
        <SimilarEvents currentEventId={event.id} currentTags={event.tags || []} />

        {/* Report button */}
        <Pressable
          style={styles.reportBtn}
          onPress={() => router.push(`/report?id=${event.id}`)}
        >
          <Text style={styles.reportBtnText}>⚠️ Report This Event</Text>
        </Pressable>
      </ScrollView>

      {/* Share sheet modal */}
      {event && (
        <ShareSheet
          event={event}
          visible={shareVisible}
          onClose={() => setShareVisible(false)}
        />
      )}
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
  errorText: {
    color: '#ff4d6a',
    fontSize: 18,
    marginBottom: 20,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 50,
    paddingBottom: 100,
  },
  // RSVP
  rsvpSection: {
    marginBottom: 20,
  },
  rsvpTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  rsvpRow: {
    flexDirection: 'row',
    gap: 10,
  },
  rsvpBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#14141f',
    borderRadius: 14,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  rsvpBtnGoingActive: {
    backgroundColor: '#00d4ff18',
    borderColor: '#00d4ff',
  },
  rsvpBtnInterestedActive: {
    backgroundColor: '#ffa72618',
    borderColor: '#ffa726',
  },
  rsvpBtnEmoji: {
    fontSize: 20,
  },
  rsvpBtnText: {
    color: '#888',
    fontSize: 14,
    fontWeight: '600',
  },
  rsvpBtnTextActive: {
    color: '#00d4ff',
  },
  rsvpBtnTextInterested: {
    color: '#ffa726',
  },
  rsvpConfirm: {
    color: '#666',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  backBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#14141f',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  backBtnText: {
    color: '#00d4ff',
    fontSize: 14,
    fontWeight: '600',
  },
  topBarRight: {
    flexDirection: 'row',
    gap: 8,
  },
  shareDetailBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#14141f',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#00d4ff44',
  },
  shareDetailBtnText: {
    color: '#00d4ff',
    fontSize: 14,
    fontWeight: '600',
  },
  saveDetailBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#14141f',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ffd70066',
  },
  saveDetailBtnActive: {
    backgroundColor: '#ffd70022',
    borderColor: '#ffd700',
  },
  saveDetailBtnText: {
    color: '#ffd700',
    fontSize: 14,
    fontWeight: '600',
  },
  // Hero
  heroSection: {
    marginBottom: 24,
  },
  trendingBadge: {
    backgroundColor: '#ff4d6a',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    marginBottom: 14,
  },
  trendingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  location: {
    fontSize: 16,
    color: '#aaa',
  },
  // Stats
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1f1f33',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#00d4ff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#777',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#1f1f33',
  },
  // Vibe
  vibeCard: {
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  vibeEmojis: {
    fontSize: 28,
    marginVertical: 8,
  },
  vibeEmpty: {
    opacity: 0.2,
  },
  vibeLabel: {
    fontSize: 14,
    color: '#bbb',
  },
  // Description
  descriptionCard: {
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: '#ccc',
    lineHeight: 22,
    marginBottom: 14,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 12,
  },
  metaTag: {
    fontSize: 12,
    color: '#888',
    backgroundColor: '#0a0a0f',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  // Sources
  sourcesCard: {
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  sourceLink: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1f1f33',
  },
  sourceLinkText: {
    color: '#00d4ff',
    fontSize: 14,
  },
  attributionNote: {
    fontSize: 11,
    color: '#555',
    marginTop: 10,
    fontStyle: 'italic',
  },
  // Report
  reportBtn: {
    alignSelf: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: '#ff4d6a44',
    borderRadius: 12,
    marginTop: 8,
  },
  reportBtnText: {
    color: '#ff4d6a',
    fontSize: 14,
    fontWeight: '600',
  },
  calendarBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00d4ff18',
    borderWidth: 1,
    borderColor: '#00d4ff44',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  calendarBtnText: {
    color: '#00d4ff',
    fontSize: 15,
    fontWeight: '700',
  },
});
