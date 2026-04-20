import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Animated, Easing } from 'react-native';

interface Props {
  vibeScore: number;
  tags?: string[];
}

const NOISE_LEVELS = [
  { level: 1, label: 'Whisper Quiet', emoji: '🤫', desc: 'Conversational — no earplugs needed', color: '#00ff88' },
  { level: 2, label: 'Chill Vibes', emoji: '🎵', desc: 'Background music — easy to chat', color: '#64b5f6' },
  { level: 3, label: 'Lively', emoji: '🔊', desc: 'Energetic — raise your voice a bit', color: '#ffa726' },
  { level: 4, label: 'LOUD', emoji: '📢', desc: 'Shouting distance — lean in to talk', color: '#ff4d6a' },
  { level: 5, label: 'DEAFENING', emoji: '🔥', desc: 'Bring earplugs — bass you can feel', color: '#e040fb' },
];

function getNoiseLevel(vibeScore: number, tags: string[]): number {
  if (tags.includes('DJ') || tags.includes('Live Music')) return Math.min(5, vibeScore + 1);
  if (tags.includes('Motorcycles')) return 4;
  if (tags.includes('Cars') || tags.includes('Car Meet') || tags.includes('Car Show')) return Math.min(4, vibeScore + 1);
  if (tags.includes('Karaoke')) return 3;
  if (tags.includes('Bar Scene') || tags.includes('Rooftop')) return 2;
  if (tags.includes('Block Party')) return Math.min(4, vibeScore);
  if (tags.includes('Bikes')) return 1;
  return Math.max(1, Math.min(5, vibeScore));
}

export default function NoiseLevel({ vibeScore, tags = [] }: Props) {
  const level = getNoiseLevel(vibeScore, tags);
  const noise = NOISE_LEVELS[level - 1];
  const bounceAnims = useRef(
    Array.from({ length: 5 }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    bounceAnims.forEach((anim, i) => {
      if (i < level) {
        Animated.loop(
          Animated.sequence([
            Animated.delay(i * 100),
            Animated.timing(anim, {
              toValue: 1,
              duration: 400 + (level * 50),
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: false,
            }),
            Animated.timing(anim, {
              toValue: 0.3,
              duration: 400 + (level * 50),
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: false,
            }),
          ])
        ).start();
      }
    });
  }, [level]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🔊 Noise Level</Text>
        <Text style={[styles.levelBadge, { color: noise.color, borderColor: noise.color + '44', backgroundColor: noise.color + '18' }]}>
          {noise.emoji} {noise.label}
        </Text>
      </View>

      {/* Animated bars */}
      <View style={styles.barsRow}>
        {bounceAnims.map((anim, i) => (
          <Animated.View
            key={i}
            style={[
              styles.bar,
              {
                height: 12 + (i + 1) * 8,
                backgroundColor: i < level ? noise.color : '#1f1f33',
                opacity: i < level
                  ? anim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.4, 1],
                    })
                  : 0.3,
              },
            ]}
          />
        ))}
      </View>

      <Text style={styles.desc}>{noise.desc}</Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  levelBadge: {
    fontSize: 11,
    fontWeight: '800',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    letterSpacing: 0.5,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    height: 56,
    gap: 8,
    marginBottom: 12,
  },
  bar: {
    width: 28,
    borderRadius: 6,
  },
  desc: {
    color: '#888',
    fontSize: 12,
    textAlign: 'center',
  },
});
