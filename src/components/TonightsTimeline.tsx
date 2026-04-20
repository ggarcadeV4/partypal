import React from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ApiEvent } from '../services/eventApi';

interface Props {
  events: ApiEvent[];
}

export default function TonightsTimeline({ events }: Props) {
  // Sort events by start time
  const sorted = [...events]
    .filter((e) => e.startsAt)
    .sort(
      (a, b) =>
        new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime()
    );

  if (sorted.length === 0) return null;

  const now = Date.now();

  const getTimeLabel = (iso: string) => {
    const d = new Date(iso);
    const h = d.getHours();
    const m = d.getMinutes();
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    return `${hour12}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  const getStatus = (iso: string) => {
    const diff = new Date(iso).getTime() - now;
    if (diff <= 0) return 'live';
    if (diff < 30 * 60 * 1000) return 'soon';
    return 'upcoming';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🌙 Tonight's Timeline</Text>
        <Text style={styles.subtitle}>{sorted.length} events</Text>
      </View>

      {sorted.map((event, index) => {
        const status = getStatus(event.startsAt);
        const isLast = index === sorted.length - 1;

        return (
          <View key={event.id} style={styles.timelineItem}>
            {/* Timeline line */}
            <View style={styles.lineCol}>
              <View
                style={[
                  styles.dot,
                  status === 'live' && styles.dotLive,
                  status === 'soon' && styles.dotSoon,
                ]}
              />
              {!isLast && <View style={styles.line} />}
            </View>

            {/* Content */}
            <View style={styles.contentCol}>
              <Text style={styles.timeLabel}>
                {getTimeLabel(event.startsAt)}
                {status === 'live' && (
                  <Text style={styles.liveTag}> 🔴 LIVE</Text>
                )}
                {status === 'soon' && (
                  <Text style={styles.soonTag}> ⚡ SOON</Text>
                )}
              </Text>
              <Text style={styles.eventTitle} numberOfLines={1}>
                {event.title}
              </Text>
              <Text style={styles.eventLocation}>
                📍 {event.location} • {event.distance}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  subtitle: {
    color: '#666',
    fontSize: 12,
  },
  // Timeline
  timelineItem: {
    flexDirection: 'row',
    minHeight: 70,
  },
  lineCol: {
    width: 24,
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#444',
    marginTop: 4,
  },
  dotLive: {
    backgroundColor: '#ff4d6a',
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  dotSoon: {
    backgroundColor: '#00ff88',
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: '#1f1f33',
    marginTop: 4,
  },
  contentCol: {
    flex: 1,
    paddingLeft: 12,
    paddingBottom: 16,
  },
  timeLabel: {
    color: '#888',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  liveTag: {
    color: '#ff4d6a',
    fontSize: 10,
    fontWeight: '800',
  },
  soonTag: {
    color: '#00ff88',
    fontSize: 10,
    fontWeight: '800',
  },
  eventTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 3,
  },
  eventLocation: {
    color: '#666',
    fontSize: 12,
  },
});
