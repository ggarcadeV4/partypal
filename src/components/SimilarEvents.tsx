import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

interface SimilarEvent {
  id: string;
  title: string;
  location: string;
  vibe: string;
  matchReason: string;
  matchPct: number;
}

interface Props {
  currentEventId: string;
  currentTags: string[];
}

const ALL_SIMILAR: SimilarEvent[] = [
  {
    id: 'evt-2',
    title: 'State Street Block Party',
    location: 'State St & University Ave',
    vibe: '🔥🔥🔥🔥🔥',
    matchReason: 'Also trending tonight',
    matchPct: 92,
  },
  {
    id: 'evt-3',
    title: 'Rooftop Sunset Session',
    location: 'Sky Lounge, Downtown',
    vibe: '🔥🔥🔥',
    matchReason: 'Similar vibe',
    matchPct: 78,
  },
  {
    id: 'evt-4',
    title: 'DJ Set @ The Warehouse',
    location: 'Industrial Blvd',
    vibe: '🔥🔥🔥🔥',
    matchReason: 'Same music style',
    matchPct: 85,
  },
];

export default function SimilarEvents({ currentEventId, currentTags }: Props) {
  const router = useRouter();
  const events = ALL_SIMILAR.filter((e) => e.id !== currentEventId).slice(0, 3);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✨ You Might Also Like</Text>

      {events.map((event) => (
        <Pressable
          key={event.id}
          style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}
          onPress={() => router.push(`/event?id=${event.id}`)}
        >
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{event.title}</Text>
            <Text style={styles.cardLocation}>📍 {event.location}</Text>
            <Text style={styles.cardVibe}>{event.vibe}</Text>
          </View>
          <View style={styles.matchBadge}>
            <Text style={styles.matchPct}>{event.matchPct}%</Text>
            <Text style={styles.matchLabel}>match</Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0d0d18',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1a1a2e',
    marginBottom: 8,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 3,
  },
  cardLocation: {
    color: '#666',
    fontSize: 11,
    marginBottom: 4,
  },
  cardVibe: {
    fontSize: 12,
  },
  matchBadge: {
    alignItems: 'center',
    backgroundColor: '#00d4ff18',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#00d4ff33',
  },
  matchPct: {
    color: '#00d4ff',
    fontSize: 18,
    fontWeight: '900',
  },
  matchLabel: {
    color: '#00d4ff',
    fontSize: 9,
    fontWeight: '600',
  },
});
