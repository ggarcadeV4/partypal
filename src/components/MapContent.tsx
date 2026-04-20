import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import RNMapView, { Marker, Callout } from 'react-native-maps';
import { MOCK_EVENTS, DEFAULT_REGION } from '../utils/mockEvents';

// Google Maps dark mode styling
const darkMapStyle = [
  { elementType: 'geometry', stylers: [{ color: '#1d2c4d' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#8ec3b9' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#1a3646' }] },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#304a7d' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#0e1626' }],
  },
];

export default function MapContent() {
  return (
    <>
      <RNMapView
        style={styles.map}
        initialRegion={DEFAULT_REGION}
        customMapStyle={darkMapStyle}
      >
        {MOCK_EVENTS.map((event) => (
          <Marker
            key={event.id}
            coordinate={{
              latitude: event.latitude,
              longitude: event.longitude,
            }}
            title={event.title}
          >
            {/* Custom marker */}
            <View
              style={[
                styles.markerContainer,
                event.trending && styles.markerTrending,
              ]}
            >
              <Text style={styles.markerEmoji}>
                {event.trending ? '🔥' : '🎵'}
              </Text>
              <Text style={styles.markerCount}>{event.postCount}</Text>
            </View>

            {/* Callout popup */}
            <Callout tooltip>
              <View style={styles.callout}>
                {event.trending && (
                  <View style={styles.calloutBadge}>
                    <Text style={styles.calloutBadgeText}>TRENDING</Text>
                  </View>
                )}
                <Text style={styles.calloutTitle}>{event.title}</Text>
                <Text style={styles.calloutLocation}>
                  📍 {event.location}
                </Text>
                <Text style={styles.calloutMeta}>
                  {event.distance} • {event.postCount} posts • {event.timeAgo}
                </Text>
                <Text style={styles.calloutVibe}>{event.vibe}</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </RNMapView>

      {/* Floating header */}
      <View style={styles.floatingHeader}>
        <Text style={styles.floatingTitle}>🗺️ Party Map</Text>
        <Text style={styles.floatingSubtitle}>
          {MOCK_EVENTS.length} events nearby
        </Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  markerContainer: {
    backgroundColor: '#14141fdd',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 2,
    borderColor: '#333',
  },
  markerTrending: {
    borderColor: '#ff4d6a',
    backgroundColor: '#1a0a10dd',
  },
  markerEmoji: {
    fontSize: 14,
  },
  markerCount: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  callout: {
    backgroundColor: '#14141f',
    borderRadius: 14,
    padding: 14,
    minWidth: 220,
    maxWidth: 280,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  calloutBadge: {
    backgroundColor: '#ff4d6a',
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 6,
  },
  calloutBadgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '800',
  },
  calloutTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  calloutLocation: {
    color: '#aaa',
    fontSize: 12,
    marginBottom: 6,
  },
  calloutMeta: {
    color: '#00d4ff',
    fontSize: 11,
    marginBottom: 4,
  },
  calloutVibe: {
    fontSize: 14,
  },
  floatingHeader: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    backgroundColor: '#14141fee',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  floatingTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  floatingSubtitle: {
    color: '#00d4ff',
    fontSize: 12,
    marginTop: 2,
  },
});
