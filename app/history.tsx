import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

interface HistoryEvent {
  id: string;
  title: string;
  location: string;
  date: string;
  vibeScore: number;
  yourRating: number | null;
  attendees: number;
}

const MOCK_HISTORY: HistoryEvent[] = [
  {
    id: 'h1',
    title: 'Delta Sigma Pi – Syllabus Week',
    location: 'Greek Row, Block C',
    date: 'Last Friday, 10 PM',
    vibeScore: 4,
    yourRating: 5,
    attendees: 120,
  },
  {
    id: 'h2',
    title: 'State Street Block Party',
    location: 'State St & University Ave',
    date: 'Last Saturday, 8 PM',
    vibeScore: 5,
    yourRating: 4,
    attendees: 350,
  },
  {
    id: 'h3',
    title: 'Karaoke Night @ The Dive',
    location: 'The Dive Bar, 4th Ave',
    date: 'Wednesday, 9 PM',
    vibeScore: 3,
    yourRating: null,
    attendees: 45,
  },
  {
    id: 'h4',
    title: 'Rooftop Sunset Mixer',
    location: 'Sky Lounge, Downtown',
    date: '2 weeks ago',
    vibeScore: 4,
    yourRating: 4,
    attendees: 80,
  },
];

const vibeEmojis = ['💀', '😐', '😊', '🔥', '🤯'];

export default function HistoryScreen() {
  const router = useRouter();

  const totalEvents = MOCK_HISTORY.length;
  const avgVibe =
    MOCK_HISTORY.reduce((s, e) => s + e.vibeScore, 0) / totalEvents;
  const ratedEvents = MOCK_HISTORY.filter((e) => e.yourRating !== null);
  const avgRating =
    ratedEvents.length > 0
      ? ratedEvents.reduce((s, e) => s + (e.yourRating || 0), 0) /
        ratedEvents.length
      : 0;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>← Back</Text>
        </Pressable>

        <Text style={styles.title}>📜 Event History</Text>
        <Text style={styles.subtitle}>Your past adventures</Text>

        {/* Summary stats */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{totalEvents}</Text>
            <Text style={styles.summaryLabel}>Attended</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{avgVibe.toFixed(1)}</Text>
            <Text style={styles.summaryLabel}>Avg Vibe</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>
              {avgRating > 0 ? avgRating.toFixed(1) : '—'}
            </Text>
            <Text style={styles.summaryLabel}>Your Avg</Text>
          </View>
        </View>

        {/* Events list */}
        {MOCK_HISTORY.map((event) => (
          <View key={event.id} style={styles.historyCard}>
            <View style={styles.cardHeader}>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{event.title}</Text>
                <Text style={styles.cardLocation}>📍 {event.location}</Text>
                <Text style={styles.cardDate}>🕐 {event.date}</Text>
              </View>
              <View style={styles.cardVibe}>
                <Text style={styles.vibeEmoji}>
                  {vibeEmojis[event.vibeScore - 1] || '😊'}
                </Text>
                <Text style={styles.vibeLabel}>{event.vibeScore}/5</Text>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.attendeeCount}>
                👥 {event.attendees} people
              </Text>
              {event.yourRating ? (
                <View style={styles.yourRating}>
                  <Text style={styles.ratingLabel}>Your rating:</Text>
                  <Text style={styles.ratingStars}>
                    {'⭐'.repeat(event.yourRating)}
                  </Text>
                </View>
              ) : (
                <Pressable style={styles.rateBtn}>
                  <Text style={styles.rateBtnText}>Rate This Event</Text>
                </Pressable>
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0f' },
  content: { padding: 20, paddingTop: 50, paddingBottom: 80 },
  backBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#14141f',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1f1f33',
    marginBottom: 24,
  },
  backBtnText: { color: '#00d4ff', fontSize: 14, fontWeight: '600' },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '900',
    marginBottom: 6,
  },
  subtitle: {
    color: '#666',
    fontSize: 14,
    marginBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    backgroundColor: '#14141f',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#1f1f33',
    marginBottom: 20,
  },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryValue: { color: '#00d4ff', fontSize: 22, fontWeight: '900' },
  summaryLabel: { color: '#555', fontSize: 11, marginTop: 4 },
  summaryDivider: { width: 1, backgroundColor: '#1f1f33' },
  historyCard: {
    backgroundColor: '#14141f',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cardInfo: { flex: 1 },
  cardTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardLocation: { color: '#888', fontSize: 12, marginBottom: 2 },
  cardDate: { color: '#555', fontSize: 12 },
  cardVibe: { alignItems: 'center' },
  vibeEmoji: { fontSize: 28 },
  vibeLabel: { color: '#666', fontSize: 10, marginTop: 2 },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#1a1a2e',
    paddingTop: 10,
  },
  attendeeCount: { color: '#666', fontSize: 12 },
  yourRating: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  ratingLabel: { color: '#555', fontSize: 11 },
  ratingStars: { fontSize: 12 },
  rateBtn: {
    backgroundColor: '#00d4ff18',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#00d4ff33',
  },
  rateBtnText: { color: '#00d4ff', fontSize: 12, fontWeight: '600' },
});
