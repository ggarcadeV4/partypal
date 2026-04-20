import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Animated } from 'react-native';

interface Props {
  current: number;
  max: number;
  label?: string;
}

export default function CapacityRing({ current, max, label = 'Capacity' }: Props) {
  const percent = Math.min(current / max, 1);
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: percent,
      duration: 1200,
      useNativeDriver: false,
    }).start();
  }, [percent]);

  // Determine color based on fill level
  const getColor = () => {
    if (percent >= 0.9) return '#ff4d6a';
    if (percent >= 0.7) return '#ffa726';
    return '#00ff88';
  };

  const color = getColor();
  const statusLabel =
    percent >= 0.9 ? '🔴 Almost Full' : percent >= 0.7 ? '🟡 Filling Up' : '🟢 Plenty of Room';

  // SVG-like ring using border trick
  const size = 90;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const filled = circumference * percent;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        {/* Ring visual using View layers (no SVG dep) */}
        <View style={styles.ringWrapper}>
          {/* Background ring */}
          <View
            style={[
              styles.ringBg,
              { width: size, height: size, borderRadius: size / 2, borderColor: '#1f1f33' },
            ]}
          />
          {/* Filled arc approximation via gradient-style border */}
          <View
            style={[
              styles.ringFill,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                borderColor: color,
                borderTopColor: percent > 0.25 ? color : 'transparent',
                borderRightColor: percent > 0.5 ? color : 'transparent',
                borderBottomColor: percent > 0.75 ? color : 'transparent',
                borderLeftColor: percent > 0 ? color : 'transparent',
                transform: [{ rotate: '-90deg' }],
              },
            ]}
          />
          <View style={styles.ringCenter}>
            <Text style={[styles.percentText, { color }]}>
              {Math.round(percent * 100)}%
            </Text>
            <Text style={styles.capacityText}>full</Text>
          </View>
        </View>

        <View style={styles.statsCol}>
          <View style={styles.statRow}>
            <Text style={styles.statIcon}>👥</Text>
            <View>
              <Text style={styles.statValue}>{current.toLocaleString()}</Text>
              <Text style={styles.statSub}>attending</Text>
            </View>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statIcon}>📊</Text>
            <View>
              <Text style={styles.statValue}>{(max - current).toLocaleString()}</Text>
              <Text style={styles.statSub}>spots left</Text>
            </View>
          </View>
          <View style={[styles.statusBadge, { borderColor: color + '44', backgroundColor: color + '18' }]}>
            <Text style={[styles.statusText, { color }]}>{statusLabel}</Text>
          </View>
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
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  ringWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: 90,
    height: 90,
  },
  ringBg: {
    position: 'absolute',
    borderWidth: 8,
  },
  ringFill: {
    position: 'absolute',
    borderWidth: 8,
  },
  ringCenter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentText: {
    fontSize: 18,
    fontWeight: '900',
  },
  capacityText: {
    color: '#555',
    fontSize: 10,
    fontWeight: '600',
  },
  statsCol: {
    flex: 1,
    gap: 10,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statIcon: {
    fontSize: 18,
    width: 28,
    textAlign: 'center',
  },
  statValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  statSub: {
    color: '#555',
    fontSize: 11,
  },
  statusBadge: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
