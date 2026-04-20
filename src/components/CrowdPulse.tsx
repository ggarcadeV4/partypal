import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Animated, Easing } from 'react-native';

interface Props {
  vibeScore: number;
  attendeeEstimate: number;
}

export default function CrowdPulse({ vibeScore, attendeeEstimate }: Props) {
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const dotAnims = useRef(
    Array.from({ length: 12 }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    // Main pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
      ])
    ).start();

    // Dots
    dotAnims.forEach((anim, i) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 120),
          Animated.timing(anim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: false,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 800,
            useNativeDriver: false,
          }),
        ])
      ).start();
    });
  }, []);

  const getLevel = () => {
    if (vibeScore >= 4) return { label: 'PACKED', color: '#ff4d6a', emoji: '🔴' };
    if (vibeScore >= 3) return { label: 'BUMPING', color: '#ffa726', emoji: '🟡' };
    if (vibeScore >= 2) return { label: 'BUILDING', color: '#00d4ff', emoji: '🔵' };
    return { label: 'QUIET', color: '#00ff88', emoji: '🟢' };
  };

  const level = getLevel();

  const pulseScale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.15],
  });

  const pulseOpacity = pulseAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.3, 0.7, 0.3],
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📡 Crowd Pulse</Text>
        <Text style={[styles.levelBadge, { color: level.color, borderColor: level.color + '44', backgroundColor: level.color + '18' }]}>
          {level.emoji} {level.label}
        </Text>
      </View>

      <View style={styles.visualizer}>
        {/* Animated pulse ring */}
        <Animated.View
          style={[
            styles.pulseRing,
            {
              borderColor: level.color,
              transform: [{ scale: pulseScale }],
              opacity: pulseOpacity,
            },
          ]}
        />

        {/* Center icon */}
        <View style={[styles.centerDot, { backgroundColor: level.color }]}>
          <Text style={styles.centerEmoji}>📡</Text>
        </View>

        {/* Animated dots */}
        <View style={styles.dotsRow}>
          {dotAnims.map((anim, i) => (
            <Animated.View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor: level.color,
                  opacity: anim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.2, 1],
                  }),
                  transform: [
                    {
                      scaleY: anim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.3, 0.4 + (vibeScore / 5) * 0.6],
                      }),
                    },
                  ],
                },
              ]}
            />
          ))}
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.pulseStat}>
          <Text style={[styles.pulseStatValue, { color: level.color }]}>
            {Math.round(attendeeEstimate * (vibeScore / 5))}
          </Text>
          <Text style={styles.pulseStatLabel}>active now</Text>
        </View>
        <View style={styles.pulseStat}>
          <Text style={[styles.pulseStatValue, { color: level.color }]}>
            {vibeScore >= 3 ? '↑' : '→'}
          </Text>
          <Text style={styles.pulseStatLabel}>
            {vibeScore >= 3 ? 'growing' : 'steady'}
          </Text>
        </View>
        <View style={styles.pulseStat}>
          <Text style={[styles.pulseStatValue, { color: level.color }]}>
            {vibeScore >= 4 ? 'NOW' : vibeScore >= 3 ? '30m' : '1h+'}
          </Text>
          <Text style={styles.pulseStatLabel}>peak ETA</Text>
        </View>
      </View>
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
    marginBottom: 16,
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
    letterSpacing: 1,
  },
  visualizer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 70,
    marginBottom: 16,
  },
  pulseRing: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
  },
  centerDot: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerEmoji: {
    fontSize: 18,
  },
  dotsRow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    height: 24,
    gap: 3,
  },
  dot: {
    width: 4,
    height: 24,
    borderRadius: 2,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#0d0d18',
    borderRadius: 10,
    padding: 12,
  },
  pulseStat: {
    flex: 1,
    alignItems: 'center',
  },
  pulseStatValue: {
    fontSize: 16,
    fontWeight: '900',
  },
  pulseStatLabel: {
    color: '#555',
    fontSize: 10,
    marginTop: 2,
  },
});
