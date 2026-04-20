import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Animated,
} from 'react-native';

interface Props {
  eventId: string;
  initialScore: number;
}

const VIBE_LEVELS = [
  { emoji: '💀', label: 'Dead', color: '#666' },
  { emoji: '😐', label: 'Meh', color: '#888' },
  { emoji: '😊', label: 'Decent', color: '#ffa726' },
  { emoji: '🔥', label: 'Fire', color: '#ff6b35' },
  { emoji: '🤯', label: 'Insane', color: '#ff4d6a' },
];

export default function VibeCheck({ eventId, initialScore }: Props) {
  const [userVote, setUserVote] = useState<number | null>(null);
  const [totalVotes, setTotalVotes] = useState(
    Math.floor(Math.random() * 40) + 12
  );
  const [showThankYou, setShowThankYou] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));

  const handleVote = (level: number) => {
    if (userVote === level) {
      setUserVote(null);
      setTotalVotes((prev) => prev - 1);
      setShowThankYou(false);
      return;
    }

    const wasVoted = userVote !== null;
    setUserVote(level);
    if (!wasVoted) setTotalVotes((prev) => prev + 1);

    // Bounce animation
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.3,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    setShowThankYou(true);
    setTimeout(() => setShowThankYou(false), 2000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Vibe Check</Text>
        <Text style={styles.voteCount}>{totalVotes} votes</Text>
      </View>
      <Text style={styles.subtitle}>How's the energy?</Text>

      <View style={styles.vibeRow}>
        {VIBE_LEVELS.map((vibe, i) => {
          const isSelected = userVote === i;
          return (
            <Pressable
              key={i}
              style={[
                styles.vibeBtn,
                isSelected && {
                  backgroundColor: `${vibe.color}22`,
                  borderColor: vibe.color,
                },
              ]}
              onPress={() => handleVote(i)}
            >
              <Animated.Text
                style={[
                  styles.vibeEmoji,
                  isSelected && {
                    transform: [{ scale: scaleAnim }],
                  },
                ]}
              >
                {vibe.emoji}
              </Animated.Text>
              <Text
                style={[
                  styles.vibeLabel,
                  isSelected && { color: vibe.color },
                ]}
              >
                {vibe.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {showThankYou && userVote !== null && (
        <View style={styles.thankYou}>
          <Text style={styles.thankYouText}>
            ✓ You rated this {VIBE_LEVELS[userVote].emoji}{' '}
            {VIBE_LEVELS[userVote].label}
          </Text>
        </View>
      )}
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
    marginBottom: 4,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  voteCount: {
    color: '#666',
    fontSize: 12,
  },
  subtitle: {
    color: '#888',
    fontSize: 13,
    marginBottom: 14,
  },
  vibeRow: {
    flexDirection: 'row',
    gap: 6,
  },
  vibeBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f1f33',
    backgroundColor: '#0d0d18',
  },
  vibeEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  vibeLabel: {
    fontSize: 10,
    color: '#666',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  thankYou: {
    marginTop: 12,
    alignItems: 'center',
  },
  thankYouText: {
    color: '#00d4ff',
    fontSize: 13,
    fontWeight: '600',
  },
});
