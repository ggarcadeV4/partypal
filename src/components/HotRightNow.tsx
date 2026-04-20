import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ApiEvent } from '../services/eventApi';

interface Props {
  events: ApiEvent[];
}

export default function HotRightNow({ events }: Props) {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  // Get only trending/hot events
  const hotEvents = events.filter((e) => e.vibeScore >= 3);

  useEffect(() => {
    if (hotEvents.length <= 1) return;

    const interval = setInterval(() => {
      // Fade out + slide
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: -20,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setCurrentIndex((prev) => (prev + 1) % hotEvents.length);
        slideAnim.setValue(20);
        // Fade in + slide back
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start();
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [hotEvents.length]);

  if (hotEvents.length === 0) return null;

  const event = hotEvents[currentIndex];
  if (!event) return null;

  // Calculate countdown
  const diff = event.startsAt
    ? new Date(event.startsAt).getTime() - Date.now()
    : 0;
  const mins = Math.max(0, Math.floor(diff / 60000));
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  const countdown =
    diff <= 0
      ? 'LIVE NOW'
      : hrs > 0
      ? `${hrs}h ${rem}m`
      : `${rem}m`;

  return (
    <Pressable
      style={styles.container}
      onPress={() => router.push(`/event?id=${event.id}`)}
    >
      <View style={styles.pulseRow}>
        <View style={styles.liveDot} />
        <Text style={styles.liveLabel}>HOT RIGHT NOW</Text>
      </View>
      <Animated.View
        style={[
          styles.contentRow,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.eventInfo}>
          <Text style={styles.eventTitle} numberOfLines={1}>
            {event.title}
          </Text>
          <Text style={styles.eventMeta}>
            📍 {event.location} • {event.postCount} posts
          </Text>
        </View>
        <View style={styles.countdownBox}>
          <Text style={styles.countdownLabel}>
            {diff <= 0 ? '🔴' : '⏰'}
          </Text>
          <Text style={styles.countdownValue}>{countdown}</Text>
        </View>
      </Animated.View>
      <View style={styles.progressBar}>
        {hotEvents.map((_, i) => (
          <View
            key={i}
            style={[
              styles.progressDot,
              i === currentIndex && styles.progressDotActive,
            ]}
          />
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a0a2e',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ff4d6a44',
    overflow: 'hidden',
  },
  pulseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ff4d6a',
  },
  liveLabel: {
    color: '#ff4d6a',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eventInfo: {
    flex: 1,
    marginRight: 12,
  },
  eventTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 3,
  },
  eventMeta: {
    color: '#888',
    fontSize: 12,
  },
  countdownBox: {
    alignItems: 'center',
    backgroundColor: '#ff4d6a22',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ff4d6a44',
  },
  countdownLabel: {
    fontSize: 14,
  },
  countdownValue: {
    color: '#ff4d6a',
    fontSize: 13,
    fontWeight: '800',
    marginTop: 2,
  },
  progressBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
    marginTop: 10,
  },
  progressDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#333',
  },
  progressDotActive: {
    backgroundColor: '#ff4d6a',
    width: 18,
  },
});
