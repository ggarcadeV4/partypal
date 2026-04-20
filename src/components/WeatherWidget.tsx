import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface WeatherData {
  temp: number;
  condition: string;
  emoji: string;
  humidity: number;
  wind: number;
  feelsLike: number;
}

// Mock weather — in prod, swap for openweathermap.org free API
function getMockWeather(): WeatherData {
  const hour = new Date().getHours();
  const isNight = hour >= 20 || hour < 6;
  const conditions = isNight
    ? [
        { condition: 'Clear', emoji: '🌙', temp: 74, humidity: 42, wind: 8, feelsLike: 72 },
        { condition: 'Partly Cloudy', emoji: '☁️', temp: 71, humidity: 55, wind: 12, feelsLike: 70 },
        { condition: 'Breezy', emoji: '💨', temp: 68, humidity: 48, wind: 20, feelsLike: 65 },
      ]
    : [
        { condition: 'Sunny', emoji: '☀️', temp: 88, humidity: 30, wind: 5, feelsLike: 90 },
        { condition: 'Hot', emoji: '🌡️', temp: 96, humidity: 22, wind: 3, feelsLike: 99 },
      ];
  return conditions[Math.floor(Math.random() * conditions.length)];
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    // Simulate fetch delay
    const timer = setTimeout(() => {
      setWeather(getMockWeather());
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  if (!weather) return null;

  const isGoodForOutdoor = weather.temp >= 60 && weather.temp <= 90 && weather.wind < 20;

  return (
    <View style={styles.container}>
      <View style={styles.mainRow}>
        <Text style={styles.emoji}>{weather.emoji}</Text>
        <View style={styles.mainInfo}>
          <Text style={styles.temp}>{weather.temp}°F</Text>
          <Text style={styles.condition}>{weather.condition}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={[styles.outdoorBadge, isGoodForOutdoor ? styles.goodBadge : styles.badBadge]}>
            {isGoodForOutdoor ? '✓ Outdoor Friendly' : '⚠ Stay Inside'}
          </Text>
        </View>
      </View>
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Feels Like</Text>
          <Text style={styles.statValue}>{weather.feelsLike}°</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Humidity</Text>
          <Text style={styles.statValue}>{weather.humidity}%</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Wind</Text>
          <Text style={styles.statValue}>{weather.wind} mph</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0d1a2e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1a3a5c',
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  emoji: {
    fontSize: 36,
  },
  mainInfo: {
    flex: 1,
  },
  temp: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
  },
  condition: {
    color: '#5897c8',
    fontSize: 13,
    fontWeight: '500',
  },
  badge: {
    alignSelf: 'flex-start',
  },
  outdoorBadge: {
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    overflow: 'hidden',
  },
  goodBadge: {
    color: '#00ff88',
    backgroundColor: '#00ff8818',
    borderWidth: 1,
    borderColor: '#00ff8844',
  },
  badBadge: {
    color: '#ffa726',
    backgroundColor: '#ffa72618',
    borderWidth: 1,
    borderColor: '#ffa72644',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0a1420',
    borderRadius: 10,
    padding: 10,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    color: '#4a6b8a',
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  statValue: {
    color: '#8fb8d8',
    fontSize: 14,
    fontWeight: '700',
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#1a3a5c',
  },
});
